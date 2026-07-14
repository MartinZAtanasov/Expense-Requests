import { useCallback, useEffect, useRef, useState } from "react";

interface UseFetchOptions {
  skip?: boolean;
  url: string;
  method?: string;
  userId?: string;
}

export function useFetchAPI<T>(options: UseFetchOptions) {
  const { skip = false, url, method = "GET", userId } = options;

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  const execute = useCallback(
    async (body?: string) => {
      const abortController = new AbortController();
      abortControllerRef.current = abortController;

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, {
          method,
          signal: abortController.signal,
          body,
          headers: {
            "x-user-id": userId || "",
            "Content-Type": "application/json",
          },
        });
        if (!response.ok) throw new Error("Did not return ok response");
        const result: T = await response.json();
        setData(result);
        return result;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
        const error =
          err instanceof Error ? err.message : "Something went wrong";
        setError(error);
      } finally {
        setLoading(false);
        if (abortControllerRef.current === abortController) {
          abortControllerRef.current = null;
        }
      }
    },
    [url, method, userId],
  );

  useEffect(() => {
    if (!skip) {
      execute();
    }

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
    };
  }, [skip, execute, method]);

  return { data, loading, error, execute };
}

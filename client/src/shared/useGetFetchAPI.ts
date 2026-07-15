import { useCallback, useEffect, useRef, useState } from "react";

interface UseFetchOptions {
  url: string;
  userId?: string;
  skip?: boolean;
}

export function useGetFetchAPI<T>(options: UseFetchOptions) {
  const { url, userId, skip } = options;

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
      abortControllerRef.current = null;
    };
  }, []);

  const execute = useCallback(async () => {
    // Cancel any ongoing request before starting a new one
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;

    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(url, {
        signal: abortController.signal,
        headers: {
          "x-user-id": userId || "",
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `HTTP ${response.status}: ${errorText || response.statusText}`,
        );
      }
      const result: T = await response.json();

      // Only update if this request is still the current one
      if (abortControllerRef.current === abortController) {
        setData(result);
      }
      return result;
    } catch (err) {
      // Ignore abort errors
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }
      const errorMsg =
        err instanceof Error ? err.message : "Something went wrong";
      if (abortControllerRef.current === abortController) {
        setError(errorMsg);
      }
    } finally {
      // Clear loading only if this request is still the current one
      if (abortControllerRef.current === abortController) {
        setLoading(false);
        abortControllerRef.current = null;
      }
    }
  }, [url, userId]);

  useEffect(() => {
    if (skip) {
      abortControllerRef.current?.abort();
      abortControllerRef.current = null;
      setLoading(false);
      return;
    }
    execute();
  }, [execute, skip]); // effect cleanup already covered by the global unmount cleanup

  return { data, loading, error, refetch: execute };
}

import { useCallback, useEffect, useRef, useState } from "react";

interface UseFetchOptions {
  url: string;
  userId?: string;
}

export function usePostFetchAPI<T>(options: UseFetchOptions) {
  const { url, userId } = options;

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  // Cleanup on unmount - abort any ongoing request
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
    };
  }, []);

  const execute = useCallback(
    async (body?: unknown, onSuccess?: () => void) => {
      // Cancel any ongoing request before starting a new one
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }

      const abortController = new AbortController();
      abortControllerRef.current = abortController;

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, {
          method: "POST",
          signal: abortController.signal,
          body: body ? JSON.stringify(body) : undefined,
          headers: {
            ...(userId && { "x-user-id": userId }),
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

        // Only update if this is still the current request
        if (abortControllerRef.current === abortController) {
          setData(result);
          setError(null);
          onSuccess?.();
          return result;
        }
      } catch (err) {
        // AbortError means either unmount or new request started
        if (err instanceof Error && err.name === "AbortError") {
          return; // Don't update state
        }

        // Only update error if this is still the current request
        if (abortControllerRef.current === abortController) {
          const errorMessage =
            err instanceof Error ? err.message : "Something went wrong";
          setError(errorMessage);
        }
      } finally {
        // Only clear loading if this is still the current request
        if (abortControllerRef.current === abortController) {
          setLoading(false);
          abortControllerRef.current = null;
        }
      }
    },
    [url, userId],
  );

  return { data, loading, error, execute };
}

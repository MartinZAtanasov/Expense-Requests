import { useCallback, useEffect, useRef, useState } from "react";

interface UseFetchOptions {
  url: string;
  userId?: string;
}

export interface ApiErrorDetails {
  message?: string;
  details?: string | Array<{ path: string; message: string }>;
}

class ApiError extends Error {
  details?: ApiErrorDetails["details"];

  constructor(message: string, details?: ApiErrorDetails["details"]) {
    super(message);
    this.details = details;
    this.name = "ApiError";
  }
}

export function usePostFetchAPI<T>(options: UseFetchOptions) {
  const { url, userId } = options;

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiErrorDetails | null>(null);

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
    async (body?: unknown, onSuccess?: (data: T) => void) => {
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
          let errorMessage = "";
          let errorDetails: ApiErrorDetails["details"] = [];
          try {
            const errorJson = await response.json();
            errorMessage = errorJson.error || response.status;
            errorDetails = errorJson.details || undefined;
          } catch (error) {
            errorMessage = await response.text();
          }

          throw new ApiError(errorMessage, errorDetails);
        }

        const result: T = await response.json();

        // Only update if this is still the current request
        if (abortControllerRef.current === abortController) {
          setData(result);
          setError(null);
          onSuccess?.(result);
          return result;
        }
      } catch (err: any) {
        // AbortError means either unmount or new request started
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        // Only update error if this is still the current request
        if (abortControllerRef.current === abortController) {
          if (err instanceof ApiError) {
            setError({ message: err.message, details: err.details });
          } else {
            const message =
              err instanceof Error ? err.message : "Something went wrong";
            setError({ message, details: undefined });
          }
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

  const clearErrors = () => {
    setError(null);
  };

  return { data, loading, error, execute, clearErrors };
}

import { useEffect, useState } from 'react';

function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}

interface Result<T> {
  load: unknown;
  attempt: number;
  data?: T;
  error?: Error;
}

export interface ApiState<T> {
  data: T | undefined;
  error: Error | undefined;
  loading: boolean;
  retry: () => void;
}

export function useApi<T>(load: (signal: AbortSignal) => Promise<T>): ApiState<T> {
  const [result, setResult] = useState<Result<T> | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    load(controller.signal)
      .then((data) => setResult({ load, attempt, data }))
      .catch((error: unknown) => {
        if (isAbortError(error)) return;
        setResult({
          load,
          attempt,
          error: error instanceof Error ? error : new Error(String(error)),
        });
      });

    return () => controller.abort();
  }, [load, attempt]);

  const current = result?.load === load && result.attempt === attempt ? result : null;

  return {
    data: current?.data,
    error: current?.error,
    loading: current === null,
    retry: () => setAttempt((value) => value + 1),
  };
}

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

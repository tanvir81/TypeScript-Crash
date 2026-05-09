import { useEffect, useState } from "react";

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useFetch<T>(url: string): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setState((prev) => ({ ...prev, data, loading: false }));
      } catch (err) {
        setState((prev) => ({ ...prev, error: err.message, loading: false }));
      } finally {
        setState((prev) => ({ ...prev, loading: false }));
      }
    };

    fetchData();
  }, [url]);

  return state;
}

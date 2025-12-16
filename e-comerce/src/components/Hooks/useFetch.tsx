import { useEffect, useState } from "react";

const useFetch = <T,>(url: string) => {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setError(null);
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("HTTP Error status code :" + response.status);
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err : Error(String(err)));
      }
    };
    fetchData();
  }, [url]);
  return { data, error };
};
export default useFetch;

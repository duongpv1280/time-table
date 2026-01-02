import { useCallback, useState } from "react";

const BaseApiUrl = process.env.NEXT_PUBLIC_BASE_API_URL;

interface ApiState {
  isLoading: boolean;
  error?: string | null;
}

interface ApiResponse<TQuery, TPayload, TData> {
  execute: (path: string, method: string, query: TQuery, input: TPayload | null) => Promise<TData[] | TData | undefined>;
  isLoading?: boolean;
  error?: string | null;
}

export function useApiRequest<TQuery, TPayload, TData>(): ApiResponse<TQuery, TPayload, TData> {
  const [apiState, setApiState] = useState<ApiState>({
    isLoading: true,
    error: null,
  });

  const execute = useCallback(async (path: string, method: string, query: TQuery | null, input: TPayload | null) => {
    try {
      let url = `${BaseApiUrl}/${path}`;
      if (!!query) {
        url += '?' + Object.keys(query).map((k, i) => `${k}=${Object.values(query)[i]}`).join('&')
      }

      if (method !== 'GET' && method !== 'DELETE') {
        const response = await fetch(
          url,
          {
            method,
            body: JSON.stringify(input)
          }
        );

        if (!response.ok) {
          // Xử lý lỗi HTTP status (4xx, 5xx)
          const errorData = await response.json().catch(() => ({ message: `Lỗi mạng: ${response.status} ${response.statusText}` }));
          throw new Error(errorData.message || `Lỗi không xác định: ${response.status}`);
        }

        return await response.json() as TData;
      } else {
        const response = await fetch(
          url,
          {
            method,
          }
        );

        if (!response.ok) {
          // Xử lý lỗi HTTP status (4xx, 5xx)
          const errorData = await response.json().catch(() => ({ message: `Lỗi mạng: ${response.status} ${response.statusText}` }));
          throw new Error(errorData.message || `Lỗi không xác định: ${response.status}`);
        }

        return await response.json() as TData[];
      }
    } catch (err) {
      console.error(err);
      if (err instanceof Error) {
        setApiState({
          isLoading: false,
          error: err.message,
        });
      } else {
        setApiState({
          isLoading: false,
          error: 'Unknown error',
        })
      }
    }
  }, []);

  return {
    execute,
    ...apiState,
  };
}
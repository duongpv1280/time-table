'use client'
// services/hooks/useFetch.ts
import { useState, useEffect, useCallback, useMemo } from 'react';

const BaseApiUrl = process.env.NEXT_PUBLIC_BASE_API_URL || 'http://192.168.1.101:8000';

// Định nghĩa trạng thái fetch chung
export interface FetchState<TResponse> {
  // mutate: (payload: TPayload) => void
  data: TResponse | null;
  isLoading: boolean;
  error: string | null;
}

// Định nghĩa các tham số đầu vào cho hàm fetch
export interface FetchParams<TPayload, TQueryParams> {
  endpoint: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  payload?: TPayload | null; // Dữ liệu gửi đi trong Body (dùng cho POST/PUT)
  queryParams?: TQueryParams | null; // Query parameters cho URL
}

// Hook Generic
export function useFetch<TResponse = unknown, TPayload = unknown | null, TQueryParams = unknown | null>({
  endpoint,
  method = 'GET',
  payload = null,
  queryParams = null,
}: FetchParams<TPayload, TQueryParams>) {
  
  // Khởi tạo trạng thái ban đầu
  const [state, setState] = useState<FetchState<TResponse>>({
    data: null,
    isLoading: true, // Mặc định là true khi component bắt đầu mount
    error: null,
  });

  // Hàm tạo URL hoàn chỉnh với endpoint và query params
  // Dùng useMemo để lưu kết quả tính toán, chỉ tạo lại khi có thay đổi của endpoint hoặc query param
  const buildUrl = useMemo(() => {
    if (!queryParams) return `${BaseApiUrl}${endpoint}`;

    const queryString = new URLSearchParams(
      Object.entries(queryParams).filter(([, value]) => value !== undefined && value !== null) as [string, string][]
    ).toString();

    return queryString ? `${BaseApiUrl}${endpoint}?${queryString}` : `${BaseApiUrl}${endpoint}`;
  }, [endpoint, queryParams]);
  
  // Hàm thực hiện fetch được bọc trong useCallback để tránh re-creation không cần thiết
  const executeFetch = useCallback(async () => {
    setState(prevState => ({ ...prevState, isLoading: true, error: null }));

    try {
      // 2. Chuẩn bị Options
      const options: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json',
          // Thêm các headers xác thực khác nếu cần
        },
      };

      // 3. Thêm Body nếu có payload và là phương thức phù hợp
      if (payload && (method === 'POST' || method === 'PUT')) {
        options.body = JSON.stringify(payload);
      }

      const response = await fetch(buildUrl, options);

      if (!response.ok) {
        // Xử lý lỗi HTTP status (4xx, 5xx)
        const errorData = await response.json().catch(() => ({ message: `Lỗi mạng: ${response.status} ${response.statusText}` }));
        throw new Error(errorData.message || `Lỗi không xác định: ${response.status}`);
      }

      // 4. Lấy dữ liệu và cập nhật trạng thái
      const data: TResponse = await response.json();

      setState({
        data,
        isLoading: false,
        error: null,
      });

    } catch (err) {
      // 5. Xử lý lỗi và cập nhật trạng thái
      if (err instanceof Error) {
        setState({
          data: null,
          isLoading: false,
          error: err.message || "Lỗi không xác định khi gọi API.",
        });
      } else {
        setState({
          data: null,
          isLoading: false,
          error: "Lỗi không xác định khi gọi API.",
        });
      }
    }
  }, [buildUrl, method, payload]); // Phụ thuộc vào các tham số đầu vào

  // Effect: Gọi API khi component mount hoặc dependencies thay đổi
  useEffect(() => {
    executeFetch();
  }, [executeFetch]);

  // Giá trị trả về cho component sử dụng
  return state;
}
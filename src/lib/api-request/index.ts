import type { FormDataFields } from "@/lib/api-request/types";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

type HeadersMap = Record<string, string>;

interface RequestOptions {
  headers?: HeadersMap;
  body?: BodyInit | null;
  skipJsonContentType?: boolean;
}

const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    let message = "Request failed";

    try {
      const error = await response.json();
      if (error && typeof error === "object" && "message" in error) {
        message = (error as { message?: string }).message ?? message;
      }
    } catch {
      // Ignore JSON parse errors and fall back to default message.
    }

    throw new Error(message);
  }

  try {
    return (await response.json()) as T;
  } catch {
    // Allow endpoints that return no JSON body (e.g. 204).
    return undefined as unknown as T;
  }
};

const request = async <T>(
  url: string,
  method: HttpMethod,
  options: RequestOptions = {},
): Promise<T> => {
  const { headers, body, skipJsonContentType } = options;

  const finalHeaders =
    body && !skipJsonContentType
      ? {
          "Content-Type": "application/json",
          ...headers,
        }
      : headers;

  const response = await fetch(url, {
    method,
    headers: finalHeaders,
    body,
    credentials: "include",
  });

  return handleResponse<T>(response);
};

export const createFormData = <T extends object>(
  data: FormDataFields<T>,
): FormData => {
  const formData = new FormData();

  Object.entries(data).forEach(([key, value]) => {
    if (value === null || value === undefined) return;

    // skip empty string (but allow "0")
    if (typeof value === "string" && value === "") return;

    if (value instanceof File || value instanceof Blob) {
      formData.append(key, value);
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (item instanceof File) {
          formData.append(key, item);
        } else if (item !== null && item !== undefined && item !== "") {
          formData.append(key, String(item));
        }
      });
      return;
    }

    formData.append(key, String(value));
  });

  return formData;
};

export const api = {
  get: <TResponse>(url: string, headers?: HeadersMap) =>
    request<TResponse>(url, "GET", { headers }),

  delete: <TResponse>(url: string, headers?: HeadersMap) =>
    request<TResponse>(url, "DELETE", { headers }),

  post: <TBody, TResponse>(url: string, data: TBody, headers?: HeadersMap) =>
    request<TResponse>(url, "POST", {
      headers,
      body: data ? JSON.stringify(data) : undefined,
    }),

  put: <TBody, TResponse>(url: string, data: TBody, headers?: HeadersMap) =>
    request<TResponse>(url, "PUT", {
      headers,
      body: data ? JSON.stringify(data) : undefined,
    }),

  patch: <TBody, TResponse>(url: string, data: TBody, headers?: HeadersMap) =>
    request<TResponse>(url, "PATCH", {
      headers,
      body: data ? JSON.stringify(data) : undefined,
    }),
} as const;

export const apiForm = {
  post: <TData extends object, TResponse>(
    url: string,
    data: FormDataFields<TData>,
    headers?: HeadersMap,
  ) => {
    const formData = createFormData<TData>(data);

    return request<TResponse>(url, "POST", {
      headers,
      body: formData,
      skipJsonContentType: true,
    });
  },

  put: <TData extends object, TResponse>(
    url: string,
    data: FormDataFields<TData>,
    headers?: HeadersMap,
  ) => {
    const formData = createFormData<TData>(data);

    return request<TResponse>(url, "PUT", {
      headers,
      body: formData,
      skipJsonContentType: true,
    });
  },

  patch: <TData extends object, TResponse>(
    url: string,
    data: FormDataFields<TData>,
    headers?: HeadersMap,
  ) => {
    const formData = createFormData<TData>(data);

    return request<TResponse>(url, "PATCH", {
      headers,
      body: formData,
      skipJsonContentType: true,
    });
  },
} as const;

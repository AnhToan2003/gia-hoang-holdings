export interface ApiMeta {
  page?: number;
  pageSize?: number;
  total?: number;
}

export interface ApiError {
  code: string;
  message: string;
}

export interface ApiEnvelope<T = unknown> {
  success: boolean;
  data: T;
  message: string;
  meta?: ApiMeta;
  error?: ApiError;
}

export function ok<T>(data: T, message = "Success", meta?: ApiMeta): ApiEnvelope<T> {
  return { success: true, data, message, ...(meta && { meta }) };
}

export function fail(code: string, message: string): ApiEnvelope<null> {
  return { success: false, data: null, message, error: { code, message } };
}

import { CREDENTIAL } from "~/common/const/credential";
import type { AxiosRequestConfig } from "axios";
import axios, { isAxiosError } from "axios";
import type { TResponse } from "~/common/types/response";

export const axiosRequest: AxiosRequestConfig = {
  baseURL: CREDENTIAL.API.base_url,
  withCredentials: true,
};

export const api = axios.create(axiosRequest);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Normalisasi error agar semua berbentuk TResponse<T>
    if (isAxiosError(error)) {
      const status = error.response?.status ?? 500;
      const message =
        error.response?.data?.message ??
        error.code ??
        "Internal Server Error";

      // Bentuk object sesuai TResponse
      const normalized: TResponse<undefined> = {
        statusCode: status,
        message,
        data: undefined,
      };
      return Promise.resolve({ data: normalized }); 
      // NOTE: axios normally rejects errors → kita ubah jadi resolve supaya tidak perlu try/catch di semua tempat
    }

    // Kalau error bukan dari axios
    const normalized: TResponse<undefined> = {
      statusCode: 500,
      message: (error as Error).message ?? "Internal Server Error",
      data: undefined,
    };
    return Promise.resolve({ data: normalized });
  }
);
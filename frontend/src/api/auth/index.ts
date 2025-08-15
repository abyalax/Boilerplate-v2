import type { TAxiosResponse } from "~/common/types/response";
import type { User } from "~/api/user/user";
import { api } from "~/lib/axios";

export type TLoginParams = {
  email: string;
  password: string;
};

export const postLogin = async (payload: TLoginParams): Promise<TAxiosResponse<User>> => {
  return await api.post("/api/auth/login", payload);
};

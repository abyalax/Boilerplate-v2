import { EMessage, type TResponse } from "~/common/types/response";
import { useSessionStore } from "~/stores/use-session";
import type { AxiosError, AxiosResponse } from "axios";
import { useNavigate } from "react-router";
import { useEffect } from "react";
import { api } from "~/lib/axios";

const SessionProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const session = useSessionStore((s) => s.session);
  const setStatus = useSessionStore((s) => s.setStatus);
  const navigate = useNavigate();

  useEffect(() => {
    if (session.status === "unauthenticated") {
      navigate("/auth/login");
      return;
    }

    const interceptor = api.interceptors.response.use(
      (response: AxiosResponse) => response,
      async (error: AxiosError<TResponse>) => {
        const originalRequest = error.config as typeof error.config & { _retry?: boolean };
        const response = error.response?.data;

        if (response?.error === EMessage.TOKEN_EXPIRED && !originalRequest._retry) {
          originalRequest._retry = true;
          try {
            setStatus("authenticating");
            console.log("Refreshing token...");
            await api.post("/auth/refresh");
            return api(originalRequest);
          } catch (err) {
            console.log("Refresh token failed...", err);
            navigate("/auth/login");
            return Promise.reject(response);
          }
        } else if (response?.statusCode === 403) {
          console.log("Access denied...", response);
          setStatus("unauthenticated");
          navigate("/auth/login");
        }

        return Promise.reject(response);
      },
    );

    return () => api.interceptors.response.eject(interceptor);
  }, [navigate, session.status, setStatus]);

  return children;
};

export default SessionProvider;

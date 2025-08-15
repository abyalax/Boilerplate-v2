import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import type { User } from "~/api/user/user";

export type TStatusSession = "authenticated" | "authenticating" | "unauthenticated" | "loading";

export type Theme = "light" | "dark" | "system";

export interface ISession {
  preference: Theme;
  user: User | undefined;
  status: TStatusSession;
}

export interface ISessionStores {
  session: ISession;
  setSession: (session: { status: TStatusSession; user: User | undefined }) => void;
  setUser: (user: User) => void;
  setStatus: (status: TStatusSession) => void;
  setRemoved: () => void;
  setPreference: (value: Theme) => void;
}

export const useSessionStore = create<ISessionStores>()(
  devtools(
    persist(
      immer((set) => ({
        session: {
          status: "unauthenticated",
          user: undefined,
          preference: "system",
        },
        setSession: (session: { status: TStatusSession; user: User | undefined }) => {
          set((s) => {
            s.session.status = session.status;
            s.session.user = session.user;
          });
        },
        setUser: (user: User) => {
          set((s) => {
            s.session.user = user;
          });
        },
        setStatus: (status: TStatusSession) => {
          set((s) => {
            s.session.status = status;
          });
        },
        setPreference: (value: Theme) => {
          set((s) => {
            s.session.preference = value;
            localStorage.setItem("theme", value);
          });
        },
        setRemoved: () => {
          set((s) => {
            s.session = {
              user: undefined,
              status: "unauthenticated",
              preference: "system",
            };
          });
        },
      })),
      {
        name: "SessionState",
        partialize: (state) => ({
          session: {
            status: state.session.status,
            user: state.session.user,
          },
        }),
      },
    ),
    { name: "SessionStore" },
  ),
);

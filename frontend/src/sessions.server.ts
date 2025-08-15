import { createCookieSessionStorage } from "react-router";
import { CREDENTIAL } from "./common/const/credential";

export const { getSession, commitSession, destroySession } = createCookieSessionStorage({
  cookie: {
    name: "__session",
    httpOnly: true,
    maxAge: 60 * 60 * 24,
    path: "/",
    sameSite: "lax",
    secrets: [CREDENTIAL.COOKIE_SECRET],
  },
});

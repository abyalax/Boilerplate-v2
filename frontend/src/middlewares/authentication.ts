/* eslint-disable @typescript-eslint/no-explicit-any */
import { redirect } from "react-router";
import { userContext } from "~/context";
import { getSession } from "~/sessions.server";

export async function authMiddleware({ request, context }: {request: Request, context: any}, next:() => Promise<Response>) {
  console.log("📍[server] auth middleware checking...");
  const session = await getSession(request.headers.get("Cookie"));
  const userId = session.get("token");
  if (!userId) throw redirect("/auth/login");
  context.set(userContext, { userId });
  return next();
}
import { redirect, type ActionFunctionArgs } from "react-router";
import { destroySession, getSession } from "~/sessions.server";

export async function loader({ request }: ActionFunctionArgs) {
  const session = await getSession(request.headers.get("Cookie"));
  return redirect("/auth/login", {
    headers: {
      "Set-Cookie": await destroySession(session),
    },
  });
}

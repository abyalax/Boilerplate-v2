import { authMiddleware } from "~/middlewares/authentication";
import type { Route } from "./+types/layout";
import { Outlet } from "react-router";

export const unstable_middleware: Route.unstable_MiddlewareFunction[] = [authMiddleware];
const Layout = () => <Outlet />;
export default Layout;

import { unstable_createContext } from "react-router";

export const userContext = unstable_createContext<{ userId: string } | null>(null);
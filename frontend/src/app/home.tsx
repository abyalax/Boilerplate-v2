import { Welcome } from "./_components/welcome/welcome";
import type { Route } from "./+types/home";

export function meta({ params }: Route.MetaArgs) {
  return [{ title: `React Router App - ${params}` }, { name: "description", content: "Welcome to React Router!" }];
}

export default function Page() {
  return <Welcome />;
}

import type { Route } from "./+types/page";
import type { TResponse } from "~/common/types/response";
import type { MetaResponse } from "~/common/types/meta";

import { H1 } from "~/components/ui/typography";
import { useRevalidator } from "react-router";
import { Button } from "~/components/ui/button";
import type { User } from "~/api/user/user";

export function meta({ loaderData }: Route.MetaArgs) {
  return [
    { title: "Users Directory" },
    { name: "description", content: "List of users with pagination and caching." },
    ...(loaderData
      ? [
          { property: "og:title", content: "Users Directory" },
          { property: "og:description", content: `Currently showing ${loaderData.data.data.length} users.` },
        ]
      : []),
  ];
}

export async function loader() {
  const data = Promise.resolve({
    statusCode: 200,
    message: "Success",
    data: { data: [], meta: { page: 1, per_page: 10, total_count: 10, total_pages: 1 } },
  });
  return data;
}

export async function clientLoader({ serverLoader }: Route.ClientLoaderArgs) {
  return serverLoader();
}

clientLoader.hydrate = true;

export async function action() {
  return { ok: true };
}
export async function clientAction({ serverAction }: Route.ClientActionArgs) {
  return serverAction();
}

export default function Page({ loaderData }: Route.ComponentProps) {
  return <Components initialData={loaderData as InitialData} />;
}

type InitialData = TResponse<{ data: User[]; meta: MetaResponse }>;

function Components({ initialData }: { initialData: InitialData }) {
  const revalidator = useRevalidator();
  return (
    <div>
      <H1>User Data (React Router v7 Cache)</H1>
      <Button onClick={() => revalidator.revalidate()}>revalidate</Button>
      <pre>
        <code>{JSON.stringify(initialData.data, null, 2)}</code>
      </pre>
    </div>
  );
}

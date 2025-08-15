import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "~/components/ui/form";
import { commitSession, getSession } from "~/sessions.server";
import { CREDENTIAL } from "~/common/const/credential";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import type { Route } from "./+types/page";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import z from "zod";
import { useSessionStore } from "~/stores/use-session";
import type { User } from "~/api/user/user";

export const action = async ({ request }: Route.ActionArgs) => {
  const session = await getSession(request.headers.get("Cookie"));
  const token = await request.formData();
  session.set("token", token);
  return new Response(JSON.stringify({ message: "Login successful" }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Set-Cookie": await commitSession(session),
    },
  });
};

export const meta: Route.MetaFunction = () => {
  return [
    { title: "Authentication | Log In" },
    { name: "description", content: "Login to your account" },
    { property: "og:title", content: "Authentication | Log In" },
    { property: "og:description", content: "Login to your account" },
  ];
};

const Page = () => <Component />;
export default Page;

const Component = () => {
  const setSession = useSessionStore((s) => s.setSession);
  const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
  });
  const navigate = useNavigate();

  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "abyalaxx@gmail.com",
      password: "password",
    },
  });

  const handleSubmit = async (value: z.infer<typeof loginSchema>) => {
    console.table(value);
    const postLogin = await fetch(`${CREDENTIAL.API.base_url}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(value),
    });
    if (postLogin.status === 200) {
      const data = await postLogin.json();
      console.log(data);
      setSession({
        status: "authenticated",
        user: data.data.user as User,
      });
      const formData = new FormData();
      formData.append("token", data.token);
      const res = await fetch("/auth/login", {
        method: "POST",
        body: formData,
      });
      console.log(res);
      if (res.ok) {
        navigate("/employee");
      }
    } else {
      console.log(await postLogin.json());
    }
  };

  return (
    <div className="mx-auto max-w-md space-y-6 py-12">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">Login</h1>
        <p className="text-gray-500 dark:text-gray-400">Enter your email below to login to your account</p>
      </div>

      <Form {...form}>
        <form className="space-y-4" onSubmit={form.handleSubmit(handleSubmit)}>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="m@example.com" type="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input placeholder="•••••••" type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full">
            {/* {isSubmitting ? "Logging in..." : "Login"} */}
            Login
          </Button>
        </form>
      </Form>
    </div>
  );
};

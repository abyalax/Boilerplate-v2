import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel } from "~/components/ui/dropdown-menu";
import { DropdownMenuItem, DropdownMenuSeparator, DropdownMenuGroup } from "~/components/ui/dropdown-menu";
import { useEffect, type PropsWithChildren, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { useSessionStore, type Theme } from "~/stores/use-session";

export function RootLayout({ children, navigation }: PropsWithChildren<{ navigation?: ReactNode }>) {
  const session = useSessionStore((s) => s.session);
  const user = useSessionStore((s) => s.session.user);
  const preference = useSessionStore((s) => s.session.preference);
  const setPreference = useSessionStore((s) => s.setPreference);
  const navigate = useNavigate();

  useEffect(() => {
    console.log(session);
  }, [session]);

  useEffect(() => {
    const applyTheme = (theme: Theme) => {
      localStorage.setItem("theme", theme);
      setPreference(theme);
      document.body.classList.remove("light", "dark");
      document.body.classList.add(theme);
    };
    const getSystemTheme = (): Theme => (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    let selectedTheme = localStorage.getItem("theme") as Theme | null;
    if (preference === "light" || preference === "dark") {
      selectedTheme = preference;
      applyTheme(selectedTheme);
    } else {
      selectedTheme = getSystemTheme();
      applyTheme(selectedTheme);

      const media = window.matchMedia("(prefers-color-scheme: dark)");
      const listener = (e: MediaQueryListEvent) => {
        applyTheme(e.matches ? "dark" : "light");
      };
      media.addEventListener("change", listener);
      return () => media.removeEventListener("change", listener);
    }
  }, [preference, setPreference]);

  return (
    <section className="bg-background min-h-screen w-full p-8">
      <div className="flex items-start justify-between">
        {navigation}
        <DropdownMenu>
          <DropdownMenuTrigger>
            <div className="flex items-center space-x-2 px-4 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800">
              <span className="font-medium">{user?.name ? user.name : "Guest"}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-52" align="end">
            <DropdownMenuLabel>Settings</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem
                onClick={() => setPreference("system")}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
                System Theme
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setPreference("light")}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
                Light Theme
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setPreference("dark")}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
                Dark Theme
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Account</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => alert("On Developement")}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => navigate("/logout")}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      {children}
    </section>
  );
}

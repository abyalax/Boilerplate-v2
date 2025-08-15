import { useSessionStore, type Theme } from "~/stores/use-session";
import { Outlet } from "react-router";
import { useEffect } from "react";
import { DropdownSettings } from "./_components/ui/dropdown";

export default function Layout() {
  return <Component />;
}

function Component() {
  const session = useSessionStore((s) => s.session);
  const preference = useSessionStore((s) => s.session.preference);
  const setPreference = useSessionStore((s) => s.setPreference);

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
      <div className="fixed top-8 right-8">
       <DropdownSettings />
      </div>
      <Outlet />
    </section>
  );
}

import { useTranslation } from "react-i18next";
import { Link, Outlet } from "react-router";

export function AppShell() {
  const { t } = useTranslation();

  return (
    <div className="app-shell">
      <header>
        <h1>{t("app.name")}</h1>
        <p>{t("app.tagline")}</p>
        <nav>
          <Link to="/learner">{t("nav.learner")}</Link>
          <Link to="/admin">{t("nav.admin")}</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

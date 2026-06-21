import { useTranslation } from "react-i18next";

export function AdminLayout() {
  const { t } = useTranslation();

  return (
    <div className="admin-layout">
      <h2>{t("admin.title")}</h2>
    </div>
  );
}

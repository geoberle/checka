import { useTranslation } from "react-i18next";

export function LearnerLayout() {
  const { t } = useTranslation();

  return (
    <div className="learner-layout">
      <h2>{t("learner.title")}</h2>
      <p>{t("learner.nothingDue")}</p>
    </div>
  );
}

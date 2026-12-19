import React from "react";
import { useLanguage } from "../../../context/LanguageContext";
import { translations } from "../../../i18n/translations";
import type { IntakeFormData } from "../type";

interface Step5SummaryProps {
  data: IntakeFormData;
  submitError: string | null;
  onEditStep: (stepIndex: number) => void;
}

const editBtnClass =
  "rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-cyan-300 hover:border-cyan-400/60 hover:bg-slate-800 transition cursor-pointer";

export const Step5Summary: React.FC<Step5SummaryProps> = ({
  data,
  submitError,
  onEditStep,
}) => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      aria-label={t.intake.step5.title}
      className="space-y-4"
    >
      <div>
        <h2 className="text-lg font-semibold text-white">
          {t.intake.step5.title}
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          {t.intake.step5.scope}
        </p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-cyan-300">
            {t.intake.step5.context}
          </h3>
          <button type="button" onClick={() => onEditStep(0)} className={editBtnClass}>
            {t.intake.step5.edit} 1
          </button>
        </div>
        <p className="text-sm text-slate-200">
          <span className="text-slate-400">{t.intake.step5.area}:</span>{" "}
          {data.problemArea ? t.options.problemArea[data.problemArea] : "—"}
        </p>
        <p className="text-sm text-slate-200 whitespace-pre-line">
          <span className="text-slate-400">{t.intake.step5.goal}:</span>{" "}
          {data.businessGoal}
        </p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-cyan-300">
            {t.intake.step2.title}
          </h3>
          <button type="button" onClick={() => onEditStep(1)} className={editBtnClass}>
            {t.intake.step5.edit} 2
          </button>
        </div>
        <p className="text-sm text-slate-200">
          <span className="text-slate-400">{t.intake.step5.tools}:</span>{" "}
          {data.currentTools}
        </p>
        <p className="text-sm text-slate-200 whitespace-pre-line">
          <span className="text-slate-400">{t.intake.step5.bottleneck}:</span>{" "}
          {data.bottleneckDescription}
        </p>
        <p className="text-sm text-slate-200">
          <span className="text-slate-400">{t.intake.step5.frequency}:</span>{" "}
          {data.frequency ? t.options.frequency[data.frequency] : "—"}
        </p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-cyan-300">
            {t.intake.step5.security}
          </h3>
          <button type="button" onClick={() => onEditStep(2)} className={editBtnClass}>
            {t.intake.step5.edit} 3
          </button>
        </div>
        <p className="text-sm text-slate-200">
          <span className="text-slate-400">{t.intake.step5.data}:</span>{" "}
          {data.dataSensitivity
            ? t.options.dataSensitivity[data.dataSensitivity]
            : "—"}
        </p>
        <p className="text-sm text-slate-200">
          <span className="text-slate-400">{t.intake.step5.autonomy}:</span>{" "}
          {data.autonomyLevel
            ? t.options.autonomy[data.autonomyLevel]
            : "—"}
        </p>
        <p className="text-sm text-slate-200">
          <span className="text-slate-400">{t.intake.step5.timeline}:</span>{" "}
          {data.startTimeline ? t.options.timeline[data.startTimeline] : "—"}
        </p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-cyan-300">
            {t.intake.step5.contact}
          </h3>
          <button type="button" onClick={() => onEditStep(3)} className={editBtnClass}>
            {t.intake.step5.edit} 4
          </button>
        </div>
        <p className="text-sm text-slate-200">
          <span className="text-slate-400">{t.intake.step5.person}:</span>{" "}
          {data.fullName} ({data.company})
        </p>
        <p className="text-sm text-slate-200">
          <span className="text-slate-400">{t.intake.step5.email}:</span>{" "}
          {data.email}
        </p>
        {data.phone && (
          <p className="text-sm text-slate-200">
            <span className="text-slate-400">{t.intake.step5.phone}:</span>{" "}
            {data.phone}
          </p>
        )}
      </div>

      {submitError && (
        <p
          role="alert"
          className="rounded-lg border border-rose-500/40 bg-rose-950/50 px-3.5 py-2.5 text-sm font-medium text-rose-300"
        >
          {t.validation[submitError as keyof typeof t.validation] ?? submitError}
        </p>
      )}
    </section>
  );
};


import React from "react";
import { useLanguage } from "../../../context/LanguageContext";
import { translations } from "../../../i18n/translations";
import type { ProblemArea, StepProps } from "../type";

const fieldClass =
  "w-full rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition";

export const Step1ProblemArea: React.FC<StepProps> = ({
  data,
  errors,
  onChange,
}) => {
  const { language } = useLanguage();
  const t = translations[language];

  const currentPlaceholder = data.problemArea
    ? t.options.businessGoalPlaceholder[data.problemArea]
    : t.intake.step1.goalDefault;

  return (
    <fieldset className="space-y-5">
      <div>
        <legend className="text-lg font-semibold text-white">
          {t.intake.step1.title}
        </legend>
        <p className="mt-1 text-xs text-slate-400">
          {t.intake.step1.intro}
        </p>
      </div>

      <div>
        <label
          htmlFor="problemArea"
          className="block text-sm font-medium text-slate-200 mb-1.5"
        >
          {t.intake.step1.areaLabel}
        </label>
        <select
          id="problemArea"
          value={data.problemArea}
          onChange={(e) =>
            onChange("problemArea", e.target.value as ProblemArea | "")
          }
          className={fieldClass}
        >
          <option value="">{t.intake.step1.areaPlaceholder}</option>
          {Object.entries(t.options.problemArea).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {errors.problemArea && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
            {t.validation[errors.problemArea]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="businessGoal"
          className="block text-sm font-medium text-slate-200 mb-1.5"
        >
          {t.intake.step1.goalLabel}
        </label>
        <textarea
          id="businessGoal"
          rows={3}
          placeholder={currentPlaceholder}
          value={data.businessGoal}
          onChange={(e) => onChange("businessGoal", e.target.value)}
          className={fieldClass}
        />
        <p className="mt-1 text-xs text-slate-400">
          {t.intake.step1.goalHint}
        </p>
        {errors.businessGoal && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
            {t.validation[errors.businessGoal]}
          </p>
        )}
      </div>
    </fieldset>
  );
};


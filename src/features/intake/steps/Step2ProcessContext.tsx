import React from "react";
import { useLanguage } from "../../../context/LanguageContext";
import { translations } from "../../../i18n/translations";
import type { ProcessFrequency, StepProps } from "../type";

const fieldClass =
  "w-full rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition";

export const Step2ProcessContext: React.FC<StepProps> = ({
  data,
  errors,
  onChange,
}) => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <fieldset className="space-y-5">
      <legend className="text-lg font-semibold text-white mb-2">
        {t.intake.step2.title}
      </legend>

      <div>
        <label
          htmlFor="currentTools"
          className="block text-sm font-medium text-slate-200 mb-1.5"
        >
          {t.intake.step2.toolsLabel}{" "}
          <span className="text-cyan-400">*</span>
        </label>
        <input
          id="currentTools"
          type="text"
          placeholder={t.intake.step2.toolsPlaceholder}
          value={data.currentTools}
          onChange={(e) => onChange("currentTools", e.target.value)}
          className={fieldClass}
        />
        <p className="mt-1 text-xs text-slate-400">
          {t.intake.step2.toolsHint}
        </p>
        {errors.currentTools && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
            {t.validation[errors.currentTools]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="bottleneckDescription"
          className="block text-sm font-medium text-slate-200 mb-1.5"
        >
          {t.intake.step2.bottleneckLabel}{" "}
          <span className="text-cyan-400">*</span>
        </label>
        <textarea
          id="bottleneckDescription"
          rows={4}
          placeholder={t.intake.step2.bottleneckPlaceholder}
          value={data.bottleneckDescription}
          onChange={(e) => onChange("bottleneckDescription", e.target.value)}
          className={fieldClass}
        />
        <p className="mt-1 text-xs text-slate-400">
          {t.intake.step2.bottleneckHint}
        </p>
        {errors.bottleneckDescription && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
            {t.validation[errors.bottleneckDescription]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="frequency"
          className="block text-sm font-medium text-slate-200 mb-1.5"
        >
          {t.intake.step2.frequencyLabel}{" "}
          <span className="text-cyan-400">*</span>
        </label>
        <select
          id="frequency"
          value={data.frequency}
          onChange={(e) =>
            onChange("frequency", e.target.value as ProcessFrequency | "")
          }
          className={fieldClass}
        >
          <option value="">{t.intake.step2.frequencyPlaceholder}</option>
          {Object.entries(t.options.frequency).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {errors.frequency && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
            {t.validation[errors.frequency]}
          </p>
        )}
      </div>
    </fieldset>
  );
};


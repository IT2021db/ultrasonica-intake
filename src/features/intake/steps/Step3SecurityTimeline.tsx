import React from "react";
import { useLanguage } from "../../../context/LanguageContext";
import { translations } from "../../../i18n/translations";
import type {
  AutonomyLevel,
  DataSensitivity,
  StartTimeline,
  StepProps,
} from "../type";

const fieldClass =
  "w-full rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition";

export const Step3SecurityTimeline: React.FC<StepProps> = ({
  data,
  errors,
  onChange,
}) => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <fieldset className="space-y-5">
      <div>
        <legend className="text-lg font-semibold text-white">
          {t.intake.step3.title}
        </legend>
        <p className="mt-1 text-xs text-slate-400">
          {t.intake.step3.intro}
        </p>
      </div>

      <div>
        <label
          htmlFor="dataSensitivity"
          className="block text-sm font-medium text-slate-200 mb-1.5"
        >
          {t.intake.step3.sensitivityLabel}{" "}
          <span className="text-cyan-400">*</span>
        </label>
        <select
          id="dataSensitivity"
          value={data.dataSensitivity}
          onChange={(e) =>
            onChange("dataSensitivity", e.target.value as DataSensitivity | "")
          }
          className={fieldClass}
        >
          <option value="">{t.intake.step3.sensitivityPlaceholder}</option>
          {Object.entries(t.options.dataSensitivity).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {errors.dataSensitivity && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
            {t.validation[errors.dataSensitivity]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="autonomyLevel"
          className="block text-sm font-medium text-slate-200 mb-1.5"
        >
          {t.intake.step3.autonomyLabel}{" "}
          <span className="text-cyan-400">*</span>
        </label>
        <select
          id="autonomyLevel"
          value={data.autonomyLevel}
          onChange={(e) =>
            onChange("autonomyLevel", e.target.value as AutonomyLevel | "")
          }
          className={fieldClass}
        >
          <option value="">{t.intake.step3.autonomyPlaceholder}</option>
          {Object.entries(t.options.autonomy).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {errors.autonomyLevel && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
            {t.validation[errors.autonomyLevel]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="startTimeline"
          className="block text-sm font-medium text-slate-200 mb-1.5"
        >
          {t.intake.step3.timelineLabel}{" "}
          <span className="text-cyan-400">*</span>
        </label>
        <select
          id="startTimeline"
          value={data.startTimeline}
          onChange={(e) =>
            onChange("startTimeline", e.target.value as StartTimeline | "")
          }
          className={fieldClass}
        >
          <option value="">{t.intake.step3.timelinePlaceholder}</option>
          {Object.entries(t.options.timeline).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {errors.startTimeline && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
            {t.validation[errors.startTimeline]}
          </p>
        )}
      </div>
    </fieldset>
  );
};


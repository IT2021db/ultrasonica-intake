import React from "react";
import { useLanguage } from "../../../context/LanguageContext";
import { translations } from "../../../i18n/translations";
import type { StepProps } from "../type";

const fieldClass =
  "w-full rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition";

export const Step4Contact: React.FC<StepProps> = ({
  data,
  errors,
  onChange,
}) => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <fieldset className="space-y-5">
      <legend className="text-lg font-semibold text-white mb-2">
        {t.intake.step4.title}
      </legend>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-slate-200 mb-1.5"
          >
            {t.intake.step4.nameLabel} <span className="text-cyan-400">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            value={data.fullName}
            onChange={(e) => onChange("fullName", e.target.value)}
            className={fieldClass}
          />
          {errors.fullName && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
              {t.validation[errors.fullName]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-sm font-medium text-slate-200 mb-1.5"
          >
            {t.intake.step4.companyLabel} <span className="text-cyan-400">*</span>
          </label>
          <input
            id="company"
            type="text"
            value={data.company}
            onChange={(e) => onChange("company", e.target.value)}
            className={fieldClass}
          />
          {errors.company && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
              {t.validation[errors.company]}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-200 mb-1.5"
          >
            {t.intake.step4.emailLabel} <span className="text-cyan-400">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={data.email}
            onChange={(e) => onChange("email", e.target.value)}
            className={fieldClass}
          />
          {errors.email && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
              {t.validation[errors.email]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-slate-200 mb-1.5"
          >
            {t.intake.step4.phoneLabel}
          </label>
          <input
            id="phone"
            type="tel"
            value={data.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={data.rodoConsent}
            onChange={(e) => onChange("rodoConsent", e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-600 bg-slate-800 text-cyan-400 focus:ring-cyan-400"
          />
          <span>
            {t.intake.step4.consent}{" "}
            <span className="text-cyan-400">*</span>
          </span>
        </label>
        {errors.rodoConsent && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
            {t.validation[errors.rodoConsent]}
          </p>
        )}
      </div>
    </fieldset>
  );
};


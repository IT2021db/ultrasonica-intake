import React from "react";
import { useCallback } from "react";
import { useIntakeForm } from "./useIntakeForm";
import { Step1ProblemArea } from "./steps/Step1ProblemArea";
import { Step2ProcessContext } from "./steps/Step2ProcessContext";
import { Step3SecurityTimeline } from "./steps/Step3SecurityTimeline";
import { Step4Contact } from "./steps/Step4Contact";
import { Step5Summary } from "./steps/Step5Summary";
import { useLanguage } from "../../context/LanguageContext";
import { translations } from "../../i18n/translations";

export const ScopeIntakeBuilder: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const t = translations[language].intake;
  const handleReturn = useCallback(() => {
    const previousPage = document.referrer;

    if (previousPage) {
      try {
        const previousUrl = new URL(previousPage);

        if (
          previousUrl.hostname === "ultrasonica.eu" ||
          previousUrl.hostname.endsWith(".ultrasonica.eu")
        ) {
          window.history.back();
          return;
        }
      } catch {
        // Nieprawidowy adres — przejd na stron gówn.
      }
    }

    window.location.assign("https://ultrasonica.eu");
  }, []);

  const {
    step,
    formData,
    errors,
    isSubmitting,
    submitError,
    submittedId,
    updateField,
    goToStep,
    handleNext,
    handleBack,
    handleSubmit,
    resetForm,
  } = useIntakeForm();

  if (submittedId) {
    return (
      <section
        aria-live="polite"
        className="mx-auto max-w-2xl rounded-2xl border border-cyan-500/30 bg-slate-900 p-6 sm:p-8 shadow-xl space-y-4"
      >
        <span className="inline-block rounded-full bg-cyan-400/15 px-3 py-1 text-xs font-semibold text-cyan-300">
          {t.confirmation.id}: {submittedId}
        </span>
        <h2 className="text-2xl font-bold text-white">
          {t.confirmation.title}
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          {t.confirmation.thanks}, {formData.fullName}. {t.confirmation.saved}{" "}
          <strong className="text-white">{formData.company}</strong>{" "}
          {t.confirmation.savedEnd}
        </p>
        <p className="text-sm leading-relaxed text-slate-400">
          {t.confirmation.followup}
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={resetForm}
            className="rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-300 transition cursor-pointer"
          >
            {t.confirmation.another}
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:py-12">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto max-w-2xl rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 shadow-2xl space-y-6"
      >
        <header className="space-y-4 border-b border-slate-800 pb-6">
          <button
            type="button"
            onClick={handleReturn}
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-300 transition"
          >
            <span aria-hidden="true">←</span>
            {language === "PL"
              ? "Wróć do poprzedniej strony"
              : "Back to previous page"}
          </button>
          
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 flex-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                {t.brand}
              </span>
              <div className="flex items-center bg-[#071933] border border-[#1a2e4e] rounded-full px-1 py-1 ml-auto">
                <button
                  type="button"
                  onClick={() => setLanguage("PL")}
                  aria-pressed={language === "PL"}
                  className={`text-[12px] leading-4 px-2.5 py-0.5 rounded-full font-semibold transition-all ${
                    language === "PL"
                      ? "bg-[#162e54] text-secondary-fixed"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  PL
                </button>
                <span className="text-slate-500 text-[12px] leading-4 px-0.5">
                  |
                </span>
                <button
                  type="button"
                  onClick={() => setLanguage("EN")}
                  aria-pressed={language === "EN"}
                  className={`text-[12px] leading-4 px-2.5 py-0.5 rounded-full font-semibold transition-all ${
                    language === "EN"
                      ? "bg-[#162e54] text-secondary-fixed"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            <span className="text-xs text-slate-400">
              {t.stage} {step + 1} {t.of} {t.steps.length}
            </span>
          </div>

          <nav aria-label={t.navigation}>
            <ol className="grid grid-cols-2 sm:grid-cols-5 gap-2 items-stretch">
              {t.steps.map((label, idx) => {
                const isActive = step === idx;
                const isCompleted = idx < step;

                return (
                  <li
                    key={label}
                    aria-current={isActive ? "step" : undefined}
                    className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition min-h-[4.75rem] flex flex-col justify-start ${
                      isActive
                        ? "border-cyan-400 bg-cyan-400/15 text-cyan-200"
                        : isCompleted
                          ? "border-slate-700 bg-slate-800/70 text-slate-200"
                          : "border-slate-800 bg-slate-900/50 text-slate-500"
                    }`}
                  >
                    <span className="block text-center text-sm font-bold mb-0">
                      {idx + 1}
                    </span>
                    <span className="block text-center leading-tight min-h-[2.5rem] flex items-center justify-center">
                      {label}
                    </span>
                  </li>
                );
              })}
            </ol>
          </nav>
        </header>

        <div className="min-h-[260px]">
          {step === 0 && (
            <Step1ProblemArea
              data={formData}
              errors={errors}
              onChange={updateField}
            />
          )}
          {step === 1 && (
            <Step2ProcessContext
              data={formData}
              errors={errors}
              onChange={updateField}
            />
          )}
          {step === 2 && (
            <Step3SecurityTimeline
              data={formData}
              errors={errors}
              onChange={updateField}
            />
          )}
          {step === 3 && (
            <Step4Contact
              data={formData}
              errors={errors}
              onChange={updateField}
            />
          )}
          {step === 4 && (
            <Step5Summary
              data={formData}
              submitError={submitError}
              onEditStep={goToStep}
            />
          )}
        </div>

        <footer className="flex items-center justify-between gap-3 border-t border-slate-800 pt-5">
          {step > 0 ? (
            <button type="button" onClick={handleBack} disabled={isSubmitting}>
              {t.back}
            </button>
          ) : (
            <div />
          )}

          {step < t.steps.length - 1 ? (
            <button type="button" onClick={handleNext}>
              {t.next}
            </button>
          ) : (
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? t.sending : t.submit}
            </button>
          )}
        </footer>

        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => {
              const confirmed = window.confirm(
                language === "PL"
                  ? "Czy na pewno chcesz wyczyścić wszystkie odpowiedzi i rozpocząć formularz od początku?"
                  : "Are you sure you want to clear all answers and start the form over?"
              );
              if (confirmed) resetForm();
            }}
            disabled={isSubmitting}
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors disabled:opacity-50"
          >
            {language === "PL"
              ? "Wyczyść formularz i zacznij od nowa"
              : "Clear form and start over"}
          </button>
        </div>
      </form>
    </div>
  );
};






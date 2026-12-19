import { useEffect, useState } from "react";
import { INITIAL_FORM_DATA, STEP_TITLES } from "./constants";
import type { FormErrors, IntakeFormData, UpdateFieldFn } from "./type";
import { validateAllSteps, validateStep } from "./validation";

const DRAFT_KEY = "ultrasonica-intake-draft";

function loadDraft(): { step: number; formData: IntakeFormData } | null {
  try {
    const saved = localStorage.getItem(DRAFT_KEY);
    if (!saved) return null;
    const draft = JSON.parse(saved);
    if (!draft.formData || typeof draft.step !== "number") return null;
    return {
      step: Math.max(0, Math.min(draft.step, STEP_TITLES.length - 1)),
      formData: { ...INITIAL_FORM_DATA, ...draft.formData },
    };
  } catch {
    return null;
  }
}

export function useIntakeForm(endpoint = "/api/inquiries") {
  const [step, setStep] = useState<number>(() => loadDraft()?.step ?? 0);
  const [formData, setFormData] = useState<IntakeFormData>(() => loadDraft()?.formData ?? INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (submittedId) {
        localStorage.removeItem(DRAFT_KEY);
      } else {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ step, formData }));
      }
    } catch {
      // Zapis roboczy jest opcjonalny.
    }
  }, [step, formData, submittedId]);

  const updateField: UpdateFieldFn = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const goToStep = (targetStep: number) => {
    setErrors({});
    setStep(Math.max(0, Math.min(targetStep, STEP_TITLES.length - 1)));
  };

  const handleNext = () => {
    const stepErrors = validateStep(step, formData);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    goToStep(step + 1);
  };

  const handleBack = () => {
    goToStep(step - 1);
  };

  const resetForm = () => {
    localStorage.removeItem(DRAFT_KEY);
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    setSubmitError(null);
    setSubmittedId(null);
    setStep(0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const allErrors = validateAllSteps(formData);
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        businessGoal: formData.businessGoal.trim(),
        currentTools: formData.currentTools.trim(),
        bottleneckDescription: formData.bottleneckDescription.trim(),
        fullName: formData.fullName.trim(),
        company: formData.company.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || null,
      };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("save");
      }

      const result = await response.json().catch(() => ({}));
      setSubmittedId(result.id ?? "OK");
    } catch (err) {
      setSubmitError(
        err instanceof Error && err.message === "save" ? "save" : "submit",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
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
  };
}







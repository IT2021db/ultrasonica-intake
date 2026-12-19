import type { FormErrors, IntakeFormData } from "./type";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateStep(step: number, data: IntakeFormData): FormErrors {
  const errors: FormErrors = {};

  switch (step) {
    case 0:
      if (!data.problemArea) {
        errors.problemArea = "problemArea";
      }
      if (data.businessGoal.trim().length < 10) {
        errors.businessGoal = "businessGoal";
      }
      break;

    case 1:
      if (!data.currentTools.trim()) {
        errors.currentTools = "currentTools";
      }
      if (data.bottleneckDescription.trim().length < 15) {
        errors.bottleneckDescription = "bottleneckDescription";
      }
      if (!data.frequency) {
        errors.frequency = "frequency";
      }
      break;

    case 2:
      if (!data.dataSensitivity) {
        errors.dataSensitivity = "dataSensitivity";
      }
      if (!data.autonomyLevel) {
        errors.autonomyLevel = "autonomyLevel";
      }
      if (!data.startTimeline) {
        errors.startTimeline = "startTimeline";
      }
      break;

    case 3:
      if (!data.fullName.trim()) {
        errors.fullName = "fullName";
      }
      if (!data.company.trim()) {
        errors.company = "company";
      }
      if (!EMAIL_REGEX.test(data.email.trim())) {
        errors.email = "email";
      }
      if (!data.rodoConsent) {
        errors.rodoConsent = "rodoConsent";
      }
      break;
  }

  return errors;
}

export function validateAllSteps(data: IntakeFormData): FormErrors {
  return {
    ...validateStep(0, data),
    ...validateStep(1, data),
    ...validateStep(2, data),
    ...validateStep(3, data),
  };
}

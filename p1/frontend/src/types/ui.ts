import { ReactNode } from 'react';
import { FormikProps } from 'formik';
import { DocumentsValues, SectionSpec } from '@app-types/documents';

export interface Option {
  value: string;
  label: string;
}

export interface SectionCardProps {
  title: string;
  children: ReactNode;
  action?: ReactNode;
}

export interface FieldRowProps {
  label: string;
  htmlFor?: string;
  required?: boolean;
  info?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

interface FormControlBase {
  // Any Formik instance; `name` may be a path like `delivery_order.bols.0.quantity`
  formik: FormikProps<any>;
  name: string;
  label: string;
  required?: boolean;
  info?: string;
  disabled?: boolean;
  className?: string;
}

export interface FormInputProps extends FormControlBase {
  type?: 'text' | 'number' | 'email' | 'tel';
  placeholder?: string;
  maxLength?: number;
  uppercase?: boolean;
  hint?: string;
  // Extra control rendered beside the input
  addon?: ReactNode;
}

export interface FormSelectProps extends FormControlBase {
  options: Option[];
  placeholder?: string;
  onValueChange?: (value: string) => void;
}

export interface StepperProps {
  steps: string[];
  current: number;
  furthest: number;
  onStepClick: (index: number) => void;
}

export interface DocumentStepProps {
  formik: FormikProps<DocumentsValues>;
  section: SectionSpec;
}

export interface SubmissionResultProps {
  payload: Record<string, unknown>;
  onStartNew: () => void;
}

export interface PortalButtonProps {
  children: ReactNode;
  type?: 'button' | 'submit';
  variant?: 'dark' | 'orange' | 'light' | 'danger';
  disabled?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  className?: string;
  onClick?: () => void;
  title?: string;
}

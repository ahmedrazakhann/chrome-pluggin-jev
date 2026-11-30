import { FormikProps, getIn, setNestedObjectValues } from 'formik';

// The error to show for a field (name may be a path like `bols.0.quantity`): only once the user has touched it or tried to continue.
export const fieldError = (formik: FormikProps<any>, name: string): string | undefined => {
  const error = getIn(formik.errors, name);
  return (getIn(formik.touched, name) || formik.submitCount > 0) && typeof error === 'string' ? error : undefined;
};

// Marks every field under `path` touched, validates, and reports whether that part of the form is valid.
export const validateSection = async (formik: FormikProps<any>, path: string) => {
  await formik.setTouched({ ...formik.touched, [path]: setNestedObjectValues(getIn(formik.values, path), true) }, false);
  const errors = await formik.validateForm();
  const sectionErrors = getIn(errors, path);
  if (!sectionErrors) return true;
  const first = firstErrorPath(sectionErrors, path);
  if (first) document.getElementById(first)?.focus();
  return false;
};

const firstErrorPath = (errors: any, path: string): string | undefined => {
  if (typeof errors === 'string') return path;
  for (const key of Object.keys(errors ?? {})) {
    const found = errors[key] ? firstErrorPath(errors[key], `${path}.${key}`) : undefined;
    if (found) return found;
  }
  return undefined;
};

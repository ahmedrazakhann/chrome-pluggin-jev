'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { FormikProvider, useFormik } from 'formik';
import * as Yup from 'yup';
import { ChevronLeft, ChevronRight, Send } from 'lucide-react';
import { DocumentsValues } from '@app-types/documents';
import DocumentStep from '@components/documents/documentStep';
import SubmissionResult from '@components/documents/submissionResult';
import Stepper from '@components/documents/stepper';
import PortalButton from '@components/ui/portalButton';
import { SECTIONS, STEPS } from '@constants/documentsData';
import { initialValues, sectionSchema, toPayload } from '@utils/documents';
import { validateSection } from '@utils/form';

const Page = () => {
  const [step, setStep] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [payload, setPayload] = useState<Record<string, unknown>>();

  const section = SECTIONS[step];

  // Formik validates only the section on screen (kept in the ref below).
  const schemaRef = useRef<Yup.ObjectSchema<any>>(Yup.object({}));
  const formik = useFormik<DocumentsValues>({
    initialValues: initialValues(),
    validationSchema: () => schemaRef.current,
    onSubmit: () => undefined,
  });

  const stepSchema = useMemo(() => Yup.object({ [section.name]: sectionSchema(section) }), [section]);
  const { validateForm } = formik;
  useEffect(() => {
    schemaRef.current = stepSchema;
    validateForm();
  }, [stepSchema, validateForm]);

  const goTo = (index: number) => {
    setStep(index);
    setFurthest(Math.max(furthest, index));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const next = async () => {
    if (await validateSection(formik, section.name)) goTo(step + 1);
  };

  const submit = async () => {
    if (await validateSection(formik, section.name)) {
      setPayload(toPayload(formik.values));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const startNew = () => {
    formik.resetForm({ values: initialValues() });
    setPayload(undefined);
    setStep(0);
    setFurthest(0);
  };

  return (
    <main className="bg-white px-3 py-4 md:px-6 md:py-6">
      {payload ? (
        <SubmissionResult payload={payload} onStartNew={startNew} />
      ) : (
        <>
          <h1 className="mb-5 text-lg text-portal-red md:text-2xl">Shipping Documents - {section.title}</h1>
          <Stepper steps={STEPS} current={step} furthest={furthest} onStepClick={goTo} />

          <div key={step} className="animate-fadeIn">
            <FormikProvider value={formik}>
              <DocumentStep formik={formik} section={section} />
            </FormikProvider>
          </div>

          <div className="mt-5 flex justify-center gap-2">
            {step > 0 ? (
              <PortalButton onClick={() => goTo(step - 1)} startIcon={<ChevronLeft size={14} />} className="min-w-28">
                Previous
              </PortalButton>
            ) : null}
            {step < STEPS.length - 1 ? (
              <PortalButton onClick={next} endIcon={<ChevronRight size={14} />} className="min-w-28">
                Next
              </PortalButton>
            ) : (
              <PortalButton variant="orange" onClick={submit} startIcon={<Send size={14} />} className="min-w-28">
                Submit
              </PortalButton>
            )}
          </div>
        </>
      )}
    </main>
  );
};

export default Page;

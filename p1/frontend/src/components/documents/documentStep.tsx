'use client';
import { FieldArray } from 'formik';
import { Plus, Trash2 } from 'lucide-react';
import { FieldSpec, RowValues } from '@app-types/documents';
import { DocumentStepProps } from '@app-types/ui';
import FormInput from '@components/ui/formInput';
import FormSelect from '@components/ui/formSelect';
import PortalButton from '@components/ui/portalButton';
import SectionCard from '@components/ui/sectionCard';
import { newRow } from '@utils/documents';

const renderField = (formik: DocumentStepProps['formik'], path: string, field: FieldSpec) => {
  const name = `${path}.${field.name}`;
  return field.type === 'select' ? (
    <FormSelect
      key={name}
      formik={formik}
      name={name}
      label={field.label}
      required
      options={(field.options ?? []).map(option => ({ value: option, label: option }))}
    />
  ) : (
    <FormInput
      key={name}
      formik={formik}
      name={name}
      label={field.label}
      required
      type={field.type === 'number' ? 'number' : 'text'}
      placeholder={field.placeholder}
    />
  );
};

const DocumentStep: React.FC<DocumentStepProps> = ({ formik, section }) => (
  <>
    <SectionCard title={section.title}>
      <div className="grid gap-x-6 gap-y-3 lg:grid-cols-2">{section.fields.map(field => renderField(formik, section.name, field))}</div>
    </SectionCard>

    {section.lists.map(list => {
      const listPath = `${section.name}.${list.name}`;
      const rows = formik.values[section.name][list.name] as RowValues[];
      return (
        <FieldArray key={list.name} name={listPath}>
          {({ push, remove }) => (
            <SectionCard
              title={list.title}
              action={
                <PortalButton variant="light" onClick={() => push(newRow(section, list.name))} startIcon={<Plus size={14} />}>
                  Add {list.itemLabel}
                </PortalButton>
              }
            >
              {rows.map((_, index) => (
                <div key={index} className="mb-3 rounded-sm border border-portal-line p-3 last:mb-0" data-testid={`${list.name}-${index}`}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[12px] font-semibold text-portal-label">
                      {list.itemLabel} {index + 1}
                    </span>
                    {rows.length > 1 ? (
                      <button
                        type="button"
                        onClick={() => remove(index)}
                        aria-label={`Remove ${list.itemLabel} ${index + 1}`}
                        className="text-portal-red hover:brightness-90"
                      >
                        <Trash2 size={15} />
                      </button>
                    ) : null}
                  </div>
                  <div className="grid gap-x-6 gap-y-3 lg:grid-cols-2">
                    {list.fields.map(field => renderField(formik, `${listPath}.${index}`, field))}
                  </div>
                </div>
              ))}
            </SectionCard>
          )}
        </FieldArray>
      );
    })}
  </>
);

export default DocumentStep;

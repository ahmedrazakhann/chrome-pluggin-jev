import * as Yup from 'yup';
import { DocumentsValues, FieldSpec, RowValues, SectionSpec, SectionValues } from '@app-types/documents';
import { SECTIONS } from '@constants/documentsData';

const emptyRow = (fields: FieldSpec[]): RowValues => Object.fromEntries(fields.map(field => [field.name, '']));

export const newRow = (section: SectionSpec, listName: string): RowValues =>
  emptyRow(section.lists.find(list => list.name === listName)?.fields ?? []);

export const initialValues = (): DocumentsValues =>
  Object.fromEntries(
    SECTIONS.map(section => [
      section.name,
      {
        ...emptyRow(section.fields),
        ...Object.fromEntries(section.lists.map(list => [list.name, [emptyRow(list.fields)]])),
      } as SectionValues,
    ])
  );

const fieldSchema = (field: FieldSpec) =>
  field.type === 'number'
    ? Yup.string()
        .trim()
        .required(`${field.label} is required`)
        .test('number', `${field.label} must be a number`, value => !value || !Number.isNaN(Number(value)))
    : Yup.string().trim().required(`${field.label} is required`);

const fieldsSchema = (fields: FieldSpec[]) => Object.fromEntries(fields.map(field => [field.name, fieldSchema(field)]));

export const sectionSchema = (section: SectionSpec) =>
  Yup.object({
    ...fieldsSchema(section.fields),
    ...Object.fromEntries(
      section.lists.map(list => [
        list.name,
        Yup.array()
          .of(Yup.object(fieldsSchema(list.fields)))
          .min(1, `Add at least one ${list.itemLabel}`),
      ])
    ),
  });

// Back to the shipping-documents JSON shape: numeric fields become numbers.
const typed = (fields: FieldSpec[], row: RowValues) =>
  Object.fromEntries(fields.map(field => [field.name, field.type === 'number' ? Number(row[field.name]) : row[field.name].trim()]));

export const toPayload = (values: DocumentsValues) =>
  Object.fromEntries(
    SECTIONS.map(section => {
      const data = values[section.name];
      return [
        section.name,
        {
          ...typed(section.fields, data as RowValues),
          ...Object.fromEntries(
            section.lists.map(list => [list.name, (data[list.name] as RowValues[]).map(row => typed(list.fields, row))])
          ),
        },
      ];
    })
  );

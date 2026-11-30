export type FieldType = 'text' | 'number' | 'select';

export interface FieldSpec {
  name: string;
  label: string;
  type?: FieldType;
  options?: string[];
  placeholder?: string;
}

export interface ListSpec {
  name: string;
  title: string;
  itemLabel: string;
  fields: FieldSpec[];
}

export interface SectionSpec {
  name: string;
  step: string;
  title: string;
  fields: FieldSpec[];
  lists: ListSpec[];
}

// One row of a repeating list, e.g. a single bol or container.
export type RowValues = Record<string, string>;

// Every field is held as a string while editing; lists hold one RowValues per row.
export type SectionValues = Record<string, string | RowValues[]>;
export type DocumentsValues = Record<string, SectionValues>;

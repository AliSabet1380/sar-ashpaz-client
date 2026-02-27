export type FormDataValue =
  | string
  | number
  | boolean
  | File
  | Blob
  | null
  | undefined;

export type FormDataFields<T extends object> = {
  [K in keyof T]: FormDataValue | FormDataValue[];
};

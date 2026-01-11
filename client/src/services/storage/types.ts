import type { Nullable } from "../../types/utils";

export interface IStorageService {
  setItem: (key: string, value: TStoreValue) => void;
  setItems: (data: Record<string, TStoreValue>) => void;
  getItem: (key: string) => Nullable<TStoreValue>;
  getItems: (keys: string[]) => TStoreValuesInfo;
  getItemsByPrefix: (prefix: string) => TStoreValuesInfo | unknown;
  removeItemsByPrefix: (prefix: string) => void;
  removeItem: (key: string) => void;
  removeItems: (keys: string[]) => void;
  clear: () => void;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type TStoreValue = string | Record<string, any>;

export type TStoreValuesInfo = {
  [key: string]: Nullable<TStoreValue>;
};

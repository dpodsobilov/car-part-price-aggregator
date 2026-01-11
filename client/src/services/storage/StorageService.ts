import { guards } from "../../types";
import type { Nullable, Optional } from "../../types/utils";

import { STORAGE_KEY_POSTFIX_IS_OBJECT } from "./constants";
import type { IStorageService, TStoreValue, TStoreValuesInfo } from "./types";

/**
 * Class to handle storage operations with support for string and object values.
 * Implements the IStorageService interface.
 */
class StorageService implements IStorageService {
  private storage: Storage;

  /**
   * Creates an instance of StorageService
   *
   * @param {Storage} [storage=localStorage] - The storage object to use, defaults to localStorage.
   */
  constructor(storage = localStorage) {
    this.storage = storage;
  }

  /**
   * Sets an item in storage
   *
   * @param {string} key  - The key for the item.
   * @param {TStoreValue} value - The value for the item.
   */
  setItem = (
    key: string,
    value: TStoreValue,
    { initCalled = false }: { initCalled?: boolean } = {}
  ) => {
    let storedValue: Optional<string>;

    if (guards.isString(value)) {
      storedValue = value;
    } else {
      storedValue = JSON.stringify(value);

      if (!initCalled) {
        this.storage.setItem(`${key}${STORAGE_KEY_POSTFIX_IS_OBJECT}`, "true");
      }
    }

    this.storage.setItem(key, storedValue);
  };

  /**
   * Sets multiple items in storage.
   *
   * @param {Record<string, TStoreValue>} data - An object containing key-value pairs to set in storage.
   */
  setItems = (
    data: Record<string, TStoreValue>,
    { initCalled = false }: { initCalled?: boolean } = {}
  ) => {
    Object.keys(data).forEach((key) => {
      this.setItem(key, data[key]!, { initCalled });
    });
  };

  /**
   * Gets an item from storage.
   *
   * @param {string} key - The key of the item to retrieve.
   * @returns {TStoreValue | null} - The retrieved item, or null if not found.
   */
  getItem = (key: string): Nullable<TStoreValue> => {
    if (key.includes(STORAGE_KEY_POSTFIX_IS_OBJECT)) {
      return this.storage.getItem(key);
    }

    const isObject = this.getItem(`${key}${STORAGE_KEY_POSTFIX_IS_OBJECT}`);

    if (!isObject) {
      return this.storage.getItem(key);
    }

    const stringifiedObject = this.storage.getItem(key);

    if (guards.isNull(stringifiedObject)) {
      return null;
    }

    try {
      return JSON.parse(stringifiedObject);
    } catch (e) {
      console.log(e);

      this.removeItem(key);

      return null;
    }
  };

  /**
   * Gets multiple items from storage.
   *
   * @param {string[]} keys - An array of keys to retrieve from storage.
   * @returns {TStoreValuesInfo} - An object containing the retrieved key-value pairs.
   */
  getItems = (keys: string[]): TStoreValuesInfo =>
    keys.reduce(
      (prev, cur: string) => Object.assign(prev, { [cur]: this.getItem(cur) }),
      {} as TStoreValuesInfo
    );

  /**
   * Gets items from storage that match a given prefix.
   *
   * @param {string} prefix - The prefix to match against keys in storage.
   * @returns {TStoreValuesInfo | unknown} - An object containing the retrieved key-value pairs, or an empty object if no prefix is provided.
   */
  getItemsByPrefix = (prefix: string): TStoreValuesInfo | unknown => {
    if (!prefix) {
      console.warn("StorageService.getItemsByPrefix: префикс не передан");

      return {};
    } else {
      return Object.keys(this.storage)
        .filter((key) => key.indexOf(prefix) === 0)
        .reduce(
          (result, key) => Object.assign(result, { [key]: this.getItem(key) }),
          {} as TStoreValuesInfo
        );
    }
  };

  /**
   * Removes items from storage that match a given prefix.
   *
   * @param {string} prefix - The prefix to match against keys in storage.
   */
  removeItemsByPrefix = (prefix: string) => {
    if (!prefix) {
      console.warn("StorageService.removeItemsByPrefix: префикс не передан");
    } else {
      return Object.keys(this.storage).forEach((key) => {
        if (key.indexOf(prefix) === 0) {
          this.storage.removeItem(key);
        }
      });
    }
  };

  /**
   * Removes an item from storage.
   *
   * @param {string} key - The key of the item to remove.
   */
  removeItem = (key: string) => {
    try {
      this.storage.removeItem(key);

      if (this.storage.getItem(`${key}${STORAGE_KEY_POSTFIX_IS_OBJECT}`)) {
        this.storage.removeItem(`${key}${STORAGE_KEY_POSTFIX_IS_OBJECT}`);
      }
    } catch (e) {
      console.log(e);
    }
  };

  /**
   * Remove multiple items from storage.
   *
   * @param {string[]} keys - An array of keys to remove from storage.
   */
  removeItems = (keys: string[]) => {
    keys.forEach((key) => {
      this.removeItem(key);
    });
  };

  /**
   *Clear all items from storage.
   */
  clear = () => {
    this.storage.clear();
  };
}

export default new StorageService();
export { StorageService };

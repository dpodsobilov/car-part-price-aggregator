export type Nullable<T> = T | null;

export type Optional<T> = T | undefined;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyFunction = (...args: any[]) => any;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type UnknownObject = Record<keyof any, unknown>;

export type Primitive = string | number | boolean | undefined | null;

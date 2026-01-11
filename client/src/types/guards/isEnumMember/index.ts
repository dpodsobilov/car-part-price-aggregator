const isEnumMember = <T>(key: unknown, inputEnum: T): key is T[keyof T] =>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Object.values(inputEnum as any).includes(key as T[keyof T]);

export default isEnumMember;

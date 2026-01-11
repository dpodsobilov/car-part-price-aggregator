import type { TLocalStorageMap } from "./types";

export const LOCAL_STORAGE_KEYS_MAP: Record<keyof TLocalStorageMap, string> = {
    userId: 'user_id',
    token: 'token',
}

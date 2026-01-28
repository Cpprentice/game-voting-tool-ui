import { storage, init } from "@neutralinojs/lib";

type StoredValue = string | null;

export async function initializeStorage() {
    if (isNeutralino()) {
        init();

        await storage.setData('__init__', '1');
        await storage.removeData('__init__');

        const keys = await storage.getKeys();
        if (!keys.includes('username')) {
            await storage.setData('username', '');
        }
        if (!keys.includes('hostname')) {
            await storage.setData('hostname', 'localhost');
        }
    }
}

/**
 * Detects whether the app is running inside Neutralino.
 */
function isNeutralino(): boolean {
    const neutralinoAvailable = (
        typeof window !== 'undefined' &&
        typeof (window as any).NL_APPID === 'string'
    );
    return neutralinoAvailable;
}

/**
 * Read a value from persistent storage.
 */
export async function getData(key: string): Promise<StoredValue> {
  if (isNeutralino()) {
    console.log('Trying to read from native storage');
    return await storage.getData(key);
  }

  return localStorage.getItem(key);
}

/**
 * Write a value to persistent storage.
 */
export async function setData(key: string, value: string): Promise<void> {
  if (isNeutralino()) {
    await storage.setData(key, value);
    return;
  }

  localStorage.setItem(key, value);
}

/**
 * Remove a value from storage.
 */
// export async function removeData(key: string): Promise<void> {
//   if (isNeutralino()) {
//     await (window as any).Neutralino.storage.removeData(key);
//     return;
//   }

//   localStorage.removeItem(key);
// }

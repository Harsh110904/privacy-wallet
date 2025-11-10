import localforage from 'localforage';
import { encryptData, decryptData, deriveEncryptionKey } from './crypto.service';

const credentialStore = localforage.createInstance({
  name: 'kyc-wallet',
  storeName: 'credentials'
});

let encryptionKey: CryptoKey | null = null;

export const initializeStorage = async (password: string) => {
  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  await localforage.setItem('salt', Array.from(salt));
  encryptionKey = await deriveEncryptionKey(password, salt);
};

export const unlockStorage = async (password: string) => {
  const saltArray = await localforage.getItem<number[]>('salt');
  if (!saltArray) throw new Error('Storage not initialized');
  
  const salt = new Uint8Array(saltArray);
  encryptionKey = await deriveEncryptionKey(password, salt);
};

export const storeCredential = async (id: string, credential: any) => {
  if (!encryptionKey) throw new Error('Storage locked');
  
  const encrypted = await encryptData(credential, encryptionKey);
  await credentialStore.setItem(id, encrypted);
};

export const getCredential = async (id: string) => {
  if (!encryptionKey) throw new Error('Storage locked');
  
  const encrypted = await credentialStore.getItem(id);
  if (!encrypted) return null;
  
  return await decryptData(encrypted, encryptionKey);
};

export const getAllCredentials = async () => {
  if (!encryptionKey) throw new Error('Storage locked');
  
  const keys = await credentialStore.keys();
  const credentials = await Promise.all(
    keys.map(async (key) => ({
      id: key,
      data: await getCredential(key)
    }))
  );
  
  return credentials;
};

export const deleteCredential = async (id: string) => {
  await credentialStore.removeItem(id);
};

import 'server-only';

import {
  createCipheriv,
  createDecipheriv,
  randomBytes,
} from 'node:crypto';

export interface EncryptedData {
  encryptedData: string;
  nonce: string;
  authTag: string;
}

function getEncryptionKey(): Buffer {
  const key = process.env.ENCRYPTION_KEY;

  if (!key || !/^[0-9a-fA-F]{64}$/.test(key)) {
    throw new Error(
      'ENCRYPTION_KEY must be a valid 32-byte hexadecimal key.'
    );
  }

  return Buffer.from(key, 'hex');
}

// Encrypt text using AES-256-GCM
export function encryptData(text: string): EncryptedData {
  const key = getEncryptionKey();
  const nonce = randomBytes(12);

  const cipher = createCipheriv('aes-256-gcm', key, nonce);

  const encrypted = Buffer.concat([
    cipher.update(text, 'utf8'),
    cipher.final(),
  ]);

  const authTag = cipher.getAuthTag();

  return {
    encryptedData: encrypted.toString('hex'),
    nonce: nonce.toString('hex'),
    authTag: authTag.toString('hex'),
  };
}


// Decrypt text using AES-256-GCM
export function decryptData(data: EncryptedData): string {
  if (
    !data ||
    typeof data.nonce !== 'string' ||
    typeof data.authTag !== 'string' ||
    typeof data.encryptedData !== 'string'
  ) {
    throw new Error('Invalid encrypted data format.');
  }

  // Validate hexadecimal format before converting to buffers.
  const hexPattern = /^[0-9a-fA-F]*$/;

  if (
    !/^[0-9a-fA-F]{24}$/.test(data.nonce) ||
    !/^[0-9a-fA-F]{32}$/.test(data.authTag) ||
    !hexPattern.test(data.encryptedData) ||
    data.encryptedData.length % 2 !== 0
  ) {
    throw new Error('Invalid encrypted data format.');
  }

  const key = getEncryptionKey();

  const nonce = Buffer.from(data.nonce, 'hex');
  const authTag = Buffer.from(data.authTag, 'hex');
  const encrypted = Buffer.from(data.encryptedData, 'hex');

  const decipher = createDecipheriv('aes-256-gcm', key, nonce);

  decipher.setAuthTag(authTag);

  const decrypted = Buffer.concat([
    decipher.update(encrypted),
    decipher.final(),
  ]);

  return decrypted.toString('utf8');
}


// Encrypt JavaScript objects
export function encryptObject<T>(data: T): EncryptedData {
  const serialized = JSON.stringify(data);

  if (typeof serialized !== 'string') {
    throw new Error('Invalid data provided for encryption.');
  }

  return encryptData(serialized);
}

// Decrypt JavaScript objects
export function decryptObject<T>(data: EncryptedData): T {
  return JSON.parse(decryptData(data)) as T;
}

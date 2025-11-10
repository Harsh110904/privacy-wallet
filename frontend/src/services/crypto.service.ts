// Client-side cryptography using Web Crypto API
// Advanced cryptographic operations for privacy-preserving KYC

/**
 * Generate ECDSA P-256 key pair for digital signatures
 * Used for authentication and non-repudiation
 */
export const generateKeyPair = async () => {
  const keyPair = await window.crypto.subtle.generateKey(
    { name: 'ECDSA', namedCurve: 'P-256' },
    true,
    ['sign', 'verify']
  );

  const publicKeyJwk = await window.crypto.subtle.exportKey('jwk', keyPair.publicKey);
  const privateKeyJwk = await window.crypto.subtle.exportKey('jwk', keyPair.privateKey);

  return { publicKey: publicKeyJwk, privateKey: privateKeyJwk };
};

/**
 * Derive encryption key from password using PBKDF2
 * 100,000 iterations for strong key derivation
 * Protects against brute-force attacks
 */
export const deriveEncryptionKey = async (password: string, salt: Uint8Array) => {
  const encoder = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits', 'deriveKey']
  );

  return await window.crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: salt as BufferSource, iterations: 100000, hash: 'SHA-256' },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    true,
    ['encrypt', 'decrypt']
  );
};

/**
 * Encrypt data using AES-256-GCM
 * Authenticated encryption with associated data (AEAD)
 * Provides both confidentiality and integrity
 */
export const encryptData = async (data: any, key: CryptoKey) => {
  const encoder = new TextEncoder();
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  
  const encrypted = await window.crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    encoder.encode(JSON.stringify(data))
  );

  return {
    ciphertext: Array.from(new Uint8Array(encrypted)),
    iv: Array.from(iv),
    algorithm: 'AES-256-GCM'
  };
};

/**
 * Decrypt AES-256-GCM encrypted data
 * Verifies authentication tag before decryption
 */
export const decryptData = async (encryptedData: any, key: CryptoKey) => {
  const decoder = new TextDecoder();
  
  const decrypted = await window.crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: new Uint8Array(encryptedData.iv) },
    key,
    new Uint8Array(encryptedData.ciphertext)
  );

  return JSON.parse(decoder.decode(decrypted));
};

/**
 * Generate SHA-256 hash of data
 * Used for commitment schemes and data integrity
 */
export const hashData = async (data: any): Promise<string> => {
  const encoder = new TextEncoder();
  const hashBuffer = await window.crypto.subtle.digest(
    'SHA-256',
    encoder.encode(JSON.stringify(data))
  );
  
  return Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
};

/**
 * Sign data using ECDSA P-256
 * Creates non-repudiable digital signature
 */
export const signData = async (data: any, privateKeyJwk: JsonWebKey): Promise<string> => {
  const encoder = new TextEncoder();
  
  const privateKey = await window.crypto.subtle.importKey(
    'jwk',
    privateKeyJwk,
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign']
  );

  const signature = await window.crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    privateKey,
    encoder.encode(JSON.stringify(data))
  );

  return Array.from(new Uint8Array(signature))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
};

/**
 * Verify ECDSA signature
 * Ensures data authenticity and integrity
 */
export const verifySignature = async (
  data: any, 
  signature: string, 
  publicKeyJwk: JsonWebKey
): Promise<boolean> => {
  const encoder = new TextEncoder();
  
  const publicKey = await window.crypto.subtle.importKey(
    'jwk',
    publicKeyJwk,
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['verify']
  );

  const signatureBytes = new Uint8Array(
    signature.match(/.{1,2}/g)!.map(byte => parseInt(byte, 16))
  );

  return await window.crypto.subtle.verify(
    { name: 'ECDSA', hash: 'SHA-256' },
    publicKey,
    signatureBytes,
    encoder.encode(JSON.stringify(data))
  );
};

/**
 * Generate cryptographically secure random bytes
 * Used for nonces, IVs, and salts
 */
export const generateRandomBytes = (length: number): Uint8Array => {
  return window.crypto.getRandomValues(new Uint8Array(length));
};

/**
 * Generate commitment hash for zero-knowledge proofs
 * Commitment = Hash(data || nonce)
 */
export const generateCommitment = async (data: any): Promise<{ commitment: string; nonce: string }> => {
  const nonce = Array.from(generateRandomBytes(32))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
  
  const commitment = await hashData({ data, nonce });
  
  return { commitment, nonce };
};

/**
 * Verify commitment opening
 * Checks if Hash(data || nonce) === commitment
 */
export const verifyCommitment = async (
  data: any, 
  nonce: string, 
  commitment: string
): Promise<boolean> => {
  const computedCommitment = await hashData({ data, nonce });
  return computedCommitment === commitment;
};

/**
 * Derive multiple keys from master key using HKDF
 * Key diversification for different purposes
 */
export const deriveSubKeys = async (
  masterKey: CryptoKey,
  info: string,
  count: number = 2
): Promise<CryptoKey[]> => {
  const keys: CryptoKey[] = [];
  
  for (let i = 0; i < count; i++) {
    const salt = new Uint8Array([i]).buffer;
    const infoBuffer = new TextEncoder().encode(info).buffer;
    
    const derivedKey = await window.crypto.subtle.deriveKey(
      {
        name: 'HKDF',
        hash: 'SHA-256',
        salt: salt,
        info: infoBuffer
      },
      masterKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
    keys.push(derivedKey);
  }
  
  return keys;
};

/**
 * Generate Merkle tree root for batch commitments
 * Efficient proof of multiple credentials
 */
export const generateMerkleRoot = async (leaves: string[]): Promise<string> => {
  if (leaves.length === 0) return '';
  if (leaves.length === 1) return leaves[0];
  
  const nextLevel: string[] = [];
  
  for (let i = 0; i < leaves.length; i += 2) {
    const left = leaves[i];
    const right = i + 1 < leaves.length ? leaves[i + 1] : left;
    const combined = await hashData({ left, right });
    nextLevel.push(combined);
  }
  
  return generateMerkleRoot(nextLevel);
};

/**
 * Export crypto metrics for transparency
 */
export const getCryptoMetrics = () => {
  return {
    encryption: 'AES-256-GCM',
    keyDerivation: 'PBKDF2 (100k iterations)',
    signature: 'ECDSA P-256',
    hash: 'SHA-256',
    zkProof: 'Groth16 zkSNARK',
    curve: 'BN128',
    storage: 'Encrypted IndexedDB'
  };
};

import crypto from 'crypto';

export const generateCommitmentHash = (data) => {
  return crypto.createHash('sha256').update(JSON.stringify(data)).digest('hex');
};

export const verifyCommitment = (data, hash) => {
  return generateCommitmentHash(data) === hash;
};

// Simulated blockchain storage
const blockchainStorage = new Map();

export const storeOnChain = async (hash, metadata) => {
  blockchainStorage.set(hash, { ...metadata, timestamp: Date.now() });
  return { txHash: crypto.randomBytes(32).toString('hex'), success: true };
};

export const getFromChain = async (hash) => {
  return blockchainStorage.get(hash);
};

import Credential from '../models/Credential.model.js';
import { generateCommitmentHash, storeOnChain } from '../services/crypto.service.js';

export const issueCredential = async (req, res) => {
  try {
    const { credentialType, data, issuer, expiresAt } = req.body;
    
    const commitmentHash = generateCommitmentHash(data);
    
    const chainResult = await storeOnChain(commitmentHash, {
      credentialType,
      issuer,
      userId: req.user._id
    });

    const credential = await Credential.create({
      userId: req.user._id,
      credentialType,
      commitmentHash,
      issuer,
      expiresAt,
      metadata: { txHash: chainResult.txHash }
    });

    res.status(201).json({ credential, commitmentHash });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCredentials = async (req, res) => {
  try {
    const credentials = await Credential.find({ userId: req.user._id, revoked: false });
    res.json({ credentials });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const revokeCredential = async (req, res) => {
  try {
    const credential = await Credential.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { revoked: true },
      { new: true }
    );

    if (!credential) {
      return res.status(404).json({ message: 'Credential not found' });
    }

    res.json({ message: 'Credential revoked', credential });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

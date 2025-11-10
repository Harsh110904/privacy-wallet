import VerificationRequest from '../models/VerificationRequest.model.js';
import Credential from '../models/Credential.model.js';
import { verifyProof } from '../services/zkp.service.js';

export const createVerificationRequest = async (req, res) => {
  try {
    const { contractorId, requestedFields } = req.body;

    const request = await VerificationRequest.create({
      verifierId: req.user._id,
      contractorId,
      requestedFields
    });

    res.status(201).json({ request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getVerificationRequests = async (req, res) => {
  try {
    const query = req.user.role === 'verifier' 
      ? { verifierId: req.user._id }
      : { contractorId: req.user._id };

    const requests = await VerificationRequest.find(query)
      .populate('verifierId', 'email')
      .populate('contractorId', 'email');

    res.json({ requests });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const submitProof = async (req, res) => {
  try {
    const { requestId, proof, publicSignals, credentialId } = req.body;

    const request = await VerificationRequest.findById(requestId);
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    const credential = await Credential.findOne({ 
      _id: credentialId, 
      userId: req.user._id 
    });

    if (!credential) {
      return res.status(404).json({ message: 'Credential not found' });
    }

    const isValid = await verifyProof(proof, publicSignals, credential.commitmentHash);

    if (!isValid) {
      return res.status(400).json({ message: 'Invalid proof' });
    }

    request.proof = { proof, publicSignals };
    request.status = 'verified';
    request.verifiedAt = new Date();
    await request.save();

    res.json({ message: 'Proof verified successfully', request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

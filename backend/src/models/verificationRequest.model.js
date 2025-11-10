import mongoose from 'mongoose';

const verificationRequestSchema = new mongoose.Schema({
  verifierId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  contractorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  requestedFields: [{ type: String }], // ['age_over_18', 'country', etc.]
  status: { type: String, enum: ['pending', 'approved', 'rejected', 'verified'], default: 'pending' },
  proof: { type: Object }, // ZKP proof data
  verifiedAt: { type: Date },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('VerificationRequest', verificationRequestSchema);

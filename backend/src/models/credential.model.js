import mongoose from 'mongoose';

const credentialSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  credentialType: { type: String, required: true }, // 'passport', 'id_card', etc.
  commitmentHash: { type: String, required: true, unique: true }, // Hash stored on-chain
  issuer: { type: String, required: true },
  issuedAt: { type: Date, default: Date.now },
  expiresAt: { type: Date },
  revoked: { type: Boolean, default: false },
  metadata: { type: Object } // Non-sensitive metadata
});

export default mongoose.model('Credential', credentialSchema);

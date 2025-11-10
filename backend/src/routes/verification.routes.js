import express from 'express';
import { createVerificationRequest, getVerificationRequests, submitProof } from '../controllers/verification.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/request', protect, createVerificationRequest);
router.get('/requests', protect, getVerificationRequests);
router.post('/submit-proof', protect, submitProof);

export default router;

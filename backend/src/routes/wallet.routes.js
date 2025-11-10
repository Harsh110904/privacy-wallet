import express from 'express';
import { protect } from '../middleware/auth.middleware.js';
import {
  getCredentials,
  createCredential,
  getCredentialById,
  updateCredential,
  deleteCredential,
  shareCredential,
} from '../controllers/wallet.controller.js';

const router = express.Router();

// Protected routes (require authentication)
router.route('/')
  .get(protect, getCredentials)
  .post(protect, createCredential);

router.route('/:id')
  .get(protect, getCredentialById)
  .put(protect, updateCredential)
  .delete(protect, deleteCredential);

router.post('/:id/share', protect, shareCredential);

export default router;

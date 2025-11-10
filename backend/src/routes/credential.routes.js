import express from 'express';
import { issueCredential, getCredentials, revokeCredential } from '../controllers/credential.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/', protect, authorize('contractor'), issueCredential);
router.get('/', protect, getCredentials);
router.patch('/:id/revoke', protect, authorize('contractor'), revokeCredential);

export default router;

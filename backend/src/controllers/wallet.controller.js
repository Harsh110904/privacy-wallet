import asyncHandler from 'express-async-handler';
import Credential from '../models/credential.model.js';
import crypto from 'crypto';

// @desc    Get all credentials for a user
// @route   GET /api/wallet
// @access  Private
export const getCredentials = asyncHandler(async (req, res) => {
  const credentials = await Credential.find({ userId: req.user._id });
  res.json(credentials);
});

// @desc    Create a new credential
// @route   POST /api/wallet
// @access  Private
export const createCredential = asyncHandler(async (req, res) => {
  const { type, title, issuer, issueDate, expiryDate, attributes } = req.body;

  // Generate a unique hash for the credential
  const credentialHash = crypto
    .createHash('sha256')
    .update(JSON.stringify({ ...req.body, userId: req.user._id, timestamp: Date.now() }))
    .digest('hex');

  const credential = await Credential.create({
    userId: req.user._id,
    type,
    title,
    issuer,
    issueDate,
    expiryDate,
    attributes,
    credentialHash,
    status: 'active',
  });

  if (credential) {
    res.status(201).json(credential);
  } else {
    res.status(400);
    throw new Error('Invalid credential data');
  }
});

// @desc    Get a single credential
// @route   GET /api/wallet/:id
// @access  Private
export const getCredentialById = asyncHandler(async (req, res) => {
  const credential = await Credential.findOne({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (credential) {
    res.json(credential);
  } else {
    res.status(404);
    throw new Error('Credential not found');
  }
});

// @desc    Update a credential
// @route   PUT /api/wallet/:id
// @access  Private
export const updateCredential = asyncHandler(async (req, res) => {
  const { type, title, issuer, issueDate, expiryDate, attributes } = req.body;

  const credential = await Credential.findOne({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (credential) {
    credential.type = type || credential.type;
    credential.title = title || credential.title;
    credential.issuer = issuer || credential.issuer;
    credential.issueDate = issueDate || credential.issueDate;
    credential.expiryDate = expiryDate || credential.expiryDate;
    credential.attributes = attributes || credential.attributes;

    const updatedCredential = await credential.save();
    res.json(updatedCredential);
  } else {
    res.status(404);
    throw new Error('Credential not found');
  }
});

// @desc    Delete a credential
// @route   DELETE /api/wallet/:id
// @access  Private
export const deleteCredential = asyncHandler(async (req, res) => {
  const credential = await Credential.findOne({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (credential) {
    await credential.remove();
    res.json({ message: 'Credential removed' });
  } else {
    res.status(404);
    throw new Error('Credential not found');
  }
});

// @desc    Share a credential
// @route   POST /api/wallet/:id/share
// @access  Private
export const shareCredential = asyncHandler(async (req, res) => {
  const { verifierId, requestedAttributes } = req.body;
  
  const credential = await Credential.findOne({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!credential) {
    res.status(404);
    throw new Error('Credential not found');
  }

  // In a real application, you would:
  // 1. Create a verification request
  // 2. Generate a secure sharing link or token
  // 3. Return the link/token to the user

  res.json({
    message: 'Credential shared successfully',
    credentialId: credential._id,
    verifierId,
    sharedAttributes: requestedAttributes || 'all',
  });
});

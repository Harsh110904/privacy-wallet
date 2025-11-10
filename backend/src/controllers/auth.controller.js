import jwt from 'jsonwebtoken';
import User from '../models/User.model.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
};

export const register = async (req, res) => {
  try {
    console.log('Registration request received:', req.body);
    const { email, password, role, publicKey } = req.body;

    // Input validation
    if (!email || !password || !role) {
      console.log('Missing required fields');
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide email, password, and role' 
      });
    }

    // Validate role
    if (!['contractor', 'verifier'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role. Must be either "contractor" or "verifier"'
      });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('Registration failed: User already exists');
      return res.status(400).json({ 
        success: false, 
        message: 'User already exists with this email' 
      });
    }

    // Create new user
    const user = await User.create({ 
      email, 
      password, 
      role,
      publicKey: publicKey || null 
    });

    if (!user) {
      throw new Error('Failed to create user');
    }

    // Generate JWT token
    const token = generateToken(user._id);
    console.log('User registered successfully:', user.email);

    // Return success response
    res.status(201).json({
      success: true,
      token,
      user: { 
        id: user._id, 
        email: user.email, 
        role: user.role,
        publicKey: user.publicKey 
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Server error during registration' 
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user._id);

    res.json({
      token,
      user: { id: user._id, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMe = async (req, res) => {
  res.json({ user: req.user });
};

import { Response } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import generateToken from '../utils/generateToken';
import { AuthRequest } from '../types';
import { ApiError, asyncHandler } from '../middleware/errorHandler';

const sendAuthResponse = (res: Response, statusCode: number, user: {
  _id: unknown;
  name: string;
  email: string;
  role: 'admin' | 'sales';
}): void => {
  const token = generateToken({ id: String(user._id), role: user.role });

  res.status(statusCode).json({
    success: true,
    data: { id: user._id, name: user.name, email: user.email, role: user.role },
    token,
  });
};

export const register = asyncHandler<AuthRequest>(async (req, res) => {
  const { name, email, password, role } = req.body;

  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(409, 'Email already registered');
  }

  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hashed, role });

  sendAuthResponse(res, 201, user);
});

export const login = asyncHandler<AuthRequest>(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid credentials');
  }

  sendAuthResponse(res, 200, user);
});

export const getMe = asyncHandler<AuthRequest>(async (req, res) => {
  if (!req.user) {
    throw new ApiError(401, 'Not authorized');
  }

  res.status(200).json({ success: true, data: req.user });
});

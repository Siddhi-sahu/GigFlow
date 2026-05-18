import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import generateToken from '../utils/generateToken';

export const register = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, email, password, role } = req.body;

        const existing = await User.findOne({ email });
        if (existing) {
        res.status(400).json({ success: false, message: 'Email already registered' });
        return;
        }

        const hashed = await bcrypt.hash(password, 12);
        const user = await User.create({ name, email, password: hashed, role });

        const token = generateToken({ id: String(user._id), role: user.role });

        res.status(201).json({
        success: true,
        data: { id: user._id, name: user.name, email: user.email, role: user.role },
        token,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error });
    }
    };

    export const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
        return;
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
        return;
        }

        const token = generateToken({ id: String(user._id), role: user.role });

        res.status(200).json({
        success: true,
        data: { id: user._id, name: user.name, email: user.email, role: user.role },
        token,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error });
    }
    };

    export const getMe = async (req: Request, res: Response): Promise<void> => {
    res.status(200).json({ success: true, data: (req as any).user });
};
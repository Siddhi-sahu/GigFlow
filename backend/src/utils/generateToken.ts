import jwt from 'jsonwebtoken';
import { AuthPayload } from '../types';

const generateToken = (payload: AuthPayload): string => {
    return jwt.sign(payload, process.env.JWT_SECRET as string, {
        expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    } as jwt.SignOptions);
};

export default generateToken;
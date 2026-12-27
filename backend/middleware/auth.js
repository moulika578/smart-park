import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

const SECRET = () => process.env.JWT_SECRET || 'smart-parking-dev-secret';

const readToken = (req) => {
  const header = req.headers.authorization || '';
  return header.startsWith('Bearer ') ? header.slice(7) : null;
};

export function signToken(user) {
  return jwt.sign({ id: String(user._id), role: user.role }, SECRET(), {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

export async function authRequired(req, res, next) {
  const token = readToken(req);
  if (!token) return res.status(401).json({ message: 'Please login to continue' });

  let payload;
  try {
    payload = jwt.verify(token, SECRET());
  } catch {
    return res.status(401).json({ message: 'Session expired — please login again' });
  }

  try {
    const user = await User.findById(payload.id);
    if (!user) return res.status(401).json({ message: 'Account no longer exists' });
    req.user = User.sanitize(user);
    next();
  } catch (e) {
    next(e);
  }
}

export async function authOptional(req, _res, next) {
  req.user = null;
  const token = readToken(req);
  if (token) {
    try {
      const payload = jwt.verify(token, SECRET());
      const user = await User.findById(payload.id);
      if (user) req.user = User.sanitize(user);
    } catch {
      /* anonymous visitor */
    }
  }
  next();
}

export function adminRequired(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
}
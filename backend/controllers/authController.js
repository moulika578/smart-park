import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { signToken } from '../middleware/auth.js';

const VEHICLE_TYPES = new Set(['car', 'bike', 'ev', 'other']);

const sendSession = (res, user) => {
  const safe = User.sanitize(user);
  res.json({ token: signToken(safe), user: safe });
};

// User login: username + vehicle type + mobile
export const userLogin = async (req, res) => {
  console.log('User login request vandhuchu');
  try {
    const username = String(req.body?.username || '').trim().toLowerCase();
    const vehicleType = String(req.body?.vehicleType || '');
    const mobile = String(req.body?.mobile || '').trim();

    if (!/^[a-z0-9._]{3,30}$/.test(username) || !VEHICLE_TYPES.has(vehicleType) || !/^[6-9]\d{9}$/.test(mobile)) {
      return res.status(400).json({ message: 'Enter a valid username, vehicle type and mobile number' });
    }

    let user = await User.findOne({ username });
    if (user && (user.role !== 'user' || user.mobile !== mobile)) {
      return res.status(401).json({ message: 'Username and mobile number do not match' });
    }

    if (user) {
      user.vehicleType = vehicleType;
      await user.save();
    } else {
      user = await User.create({ name: username, username, mobile, vehicleType, role: 'user' });
    }
    sendSession(res, user);
  } catch (e) {
    console.error('LOGIN ERROR:', e);
    res.status(500).json({ message: e.message });
  }
};

// Admin login: email + password
export const adminLogin = async (req, res) => {
  console.log('Admin login request vandhuchu');
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email, role: 'admin' });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    sendSession(res, user);
  } catch (e) {
    console.error('ADMIN LOGIN ERROR:', e);
    res.status(500).json({ message: e.message });
  }
};
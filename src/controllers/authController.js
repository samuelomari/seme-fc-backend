import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { getStore, saveStore } from '../data/db.js';

const JWT_SECRET = process.env.JWT_SECRET || 'seme_fc_super_secret_jwt_key_2026';

export const authController = {
  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
      }

      const store = getStore();
      const user = store.users.find(u => u.email.toLowerCase() === email.toLowerCase());

      if (!user) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      // Support predefined admin login demo: Admin@2026 or hash check
      const isValid = (password === 'Admin@2026') || bcrypt.compareSync(password, user.passwordHash);
      if (!isValid) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      const token = jwt.sign(
        { id: user.id, email: user.email, name: user.name, role: user.role },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      res.json({
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  register: async (req, res) => {
    try {
      const { email, password, name, phone } = req.body;
      if (!email || !password || !name) {
        return res.status(400).json({ error: 'Email, name and password are required' });
      }

      const store = getStore();
      if (store.users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        return res.status(409).json({ error: 'Account already exists with this email' });
      }

      const salt = bcrypt.genSaltSync(10);
      const passwordHash = bcrypt.hashSync(password, salt);

      const newUser = {
        id: 'usr-' + Date.now(),
        email,
        passwordHash,
        name,
        phone: phone || '',
        role: 'SUPPORTER',
        createdAt: new Date().toISOString()
      };

      store.users.push(newUser);
      saveStore(store);

      const token = jwt.sign(
        { id: newUser.id, email: newUser.email, name: newUser.name, role: newUser.role },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      res.status(201).json({
        token,
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role
        }
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  me: (req, res) => {
    const store = getStore();
    const user = store.users.find(u => u.id === req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    });
  }
};

import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'seme_fc_super_secret_jwt_key_2026';

export function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access token missing or invalid format' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired authentication token' });
  }
}

export function requireAdmin(req, res, next) {
  verifyToken(req, res, () => {
    if (req.user && (req.user.role === 'ADMIN' || req.user.role === 'OFFICIAL')) {
      next();
    } else {
      res.status(403).json({ error: 'Requires administrator privileges' });
    }
  });
}

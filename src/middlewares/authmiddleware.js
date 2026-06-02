const jwt = require('jsonwebtoken');

const authmiddleware = (req, res, next) => {
  try {
    const authheader = req.headers.authorization;
    if (!authheader || !authheader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided, access denied' });
    }

    const token = authheader.split(' ')[1];
    req.user  = jwt.verify(token, process.env.JWT_SECRET);
    next();

  } 
  catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
module.exports = authmiddleware;
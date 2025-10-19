// middleware/auth.js
const auth = async (req, res, next) => {
  try {
    // Mock authentication - always succeed for testing
    req.user = {
      id: "65a3b5e26b345e00133a46ca",
      email: "user@example.com",
      role: "user"
    };
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Authentication failed'
    });
  }
};

module.exports = { auth };
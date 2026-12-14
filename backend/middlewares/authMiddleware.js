const jwt = require('jsonwebtoken')
const Trader = require('../models/traderSchema')

function verify_token(req, res, next) {
  const authHeader = req.headers['authorization'];
  // Extract from "Bearer <token>"
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Access token missing' });

try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Attach the decoded payload to the request object
    req.user = decoded; 
    
    // Move to the next middleware or route handler
    next(); 
  } catch (err) {
    // Handle expired or tampered tokens
    return res.status(403).json({ message: 'Invalid or expired token.' });
  }
}

const verify_trader_account = async (req, res, next) => {
  const traderId = req.user.id;
  // Assuming you have a Trader model to check if the trader exists
  const Trader = require('../models/traderSchema');
  const trader = await Trader.findById(traderId); 
  if (!trader) {
    return res.status(404).json({ message: 'Trader account not found.' });
  }
  req.trader = trader; // Attach the trader object to the request for further use
  next();
};

module.exports = {verify_token, verify_trader_account}

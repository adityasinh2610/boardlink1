const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const validateEnv = () => {
  const port = Number(process.env.PORT || 5000);
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/mern_app';
  const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
  const nodeEnv = process.env.NODE_ENV || 'development';
  const jwtSecret = process.env.JWT_SECRET || 'boardlink_dev_secret';

  if (Number.isNaN(port) || port <= 0) {
    throw new Error('Invalid PORT environment variable');
  }

  return {
    port,
    mongoUri,
    clientOrigin,
    nodeEnv,
    jwtSecret,
  };
};

module.exports = { validateEnv };

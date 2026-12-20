const { validateEnv } = require('./config/env');
const { connectDB } = require('./config/db');
const { createApp } = require('./app');

const startServer = async () => {
  const config = validateEnv();
  const app = createApp(config.clientOrigin);

  try {
    await connectDB(config.mongoUri);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
  }

  app.listen(config.port, () => {
    console.log(`Server running in ${config.nodeEnv} mode on port ${config.port}`);
  });
};

startServer();

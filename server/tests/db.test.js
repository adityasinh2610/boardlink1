const mongoose = require('mongoose');
const { connectDB } = require('../config/db');

jest.mock('mongoose', () => ({
  connect: jest.fn(),
}));

describe('Database connection configuration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('throws error when MONGO_URI is missing', async () => {
    await expect(connectDB('')).rejects.toThrow(
      'MONGO_URI is required to connect to MongoDB'
    );
  });

  test('calls mongoose.connect with provided URI', async () => {
    const mockConn = { connection: { host: 'localhost' } };
    mongoose.connect.mockResolvedValueOnce(mockConn);

    const conn = await connectDB('mongodb://localhost:27017/mern_app');
    expect(mongoose.connect).toHaveBeenCalledWith(
      'mongodb://localhost:27017/mern_app'
    );
    expect(conn).toBe(mockConn);
  });
});

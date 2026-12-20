const { formatResponse } = require('../utils/response');
const { validateEnv } = require('../config/env');

describe('Core utilities and environment configuration', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  test('formatResponse returns standardized payload', () => {
    const result = formatResponse({ id: 1 }, 'Created');
    expect(result).toEqual({
      status: 'ok',
      message: 'Created',
      data: { id: 1 },
    });
  });

  test('validateEnv returns defaults when env vars are not set', () => {
    delete process.env.PORT;
    delete process.env.MONGO_URI;
    delete process.env.CLIENT_ORIGIN;
    delete process.env.NODE_ENV;

    const config = validateEnv();
    expect(config.port).toBe(5000);
    expect(config.mongoUri).toBe('mongodb://localhost:27017/mern_app');
    expect(config.clientOrigin).toBe('http://localhost:5173');
    expect(config.nodeEnv).toBe('development');
  });

  test('validateEnv throws on invalid PORT', () => {
    process.env.PORT = 'not-a-number';
    expect(() => validateEnv()).toThrow('Invalid PORT environment variable');
  });
});

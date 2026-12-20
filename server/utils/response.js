const formatResponse = (data, message = 'Success') => ({
  status: 'ok',
  message,
  data,
});

module.exports = { formatResponse };

import { formatErrorResponse } from '../utils/errorHandler.js';

// Global error handling middleware
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);

  const errorResponse = formatErrorResponse(err);

  res.status(errorResponse.statusCode).json(errorResponse);
};

export default errorHandler;

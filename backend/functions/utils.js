const headers = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token',
  'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS'
};

function success(body) {
  return {
    statusCode: 200,
    headers,
    body: JSON.stringify(body)
  };
}

function created(body) {
  return {
    statusCode: 201,
    headers,
    body: JSON.stringify(body)
  };
}

function error(statusCode, message) {
  return {
    statusCode,
    headers,
    body: JSON.stringify({ error: message })
  };
}

function badRequest(message) {
  return error(400, message);
}

function notFound(message = 'Resource not found') {
  return error(404, message);
}

function internalError(message = 'Internal server error') {
  return error(500, message);
}

module.exports = {
  success,
  created,
  error,
  badRequest,
  notFound,
  internalError
};

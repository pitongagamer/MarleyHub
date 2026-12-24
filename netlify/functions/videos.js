const pagina = require('../../pagina');
exports.handler = async event => {
  const result = pagina(event.queryStringParameters?.page);
  return {
    statusCode: result.error ? 400 : 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(result)
  };
};

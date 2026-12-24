const { capa } = require('../../capa');
exports.handler = event => capa(event.queryStringParameters?.id);

const http = require('http');

const server = http.createServer((req, res) => {
    res.end('Envio una respuesta');
})
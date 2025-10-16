const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 4000;
const HOST = '0.0.0.0';

const server = http.createServer((req, res) => {
    let filePath = '';

    if (req.url === '/' || req.url === '/index.html') {
        filePath = path.join(__dirname, 'index.html');
    } else if (req.url === '/style.css') {
        filePath = path.join(__dirname, 'style.css');
    } else {
        res.writeHead(404);
        res.end('Página no encontrada');
        return;
    }

    const ext = path.extname(filePath);

    let contentType = 'text/html';
    if (ext === '.css') contentType = 'text/css';

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(500);
            res.end('Error al cargar el archivo');
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
});

server.listen(PORT, HOST, () => {
    console.log(`Servidor corriendo en http://${HOST}:${PORT}`);
});

const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(429, {
        'Content-Type': 'text/html',
        'Retry-After': '60'
    });
    res.end('<h1>429 Too Many Requests</h1><p>Slow down! Try again in 60 seconds.</p>');
});

server.listen(3000, () => {
    console.log('429 Server running at http://localhost:3000');
});

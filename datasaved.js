const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(201, { 'Content-Type': 'text/html' });
    res.end('<h1>201 Created</h1><p>New user account successfully created!</p>');
});

server.listen(3000, () => {
    console.log('201 Server running at http://localhost:3000');
});

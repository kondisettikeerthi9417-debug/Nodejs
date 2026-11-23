const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(302, { 'Location': 'https://google.com' });
    res.end();
});

server.listen(3000, () => {
    console.log('Redirect Server running at http://localhost:3000');
});

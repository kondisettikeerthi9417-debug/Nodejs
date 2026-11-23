const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {

    // 1. When you click "Save", receive the new text and add it to data.txt
    if (req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk; });
        req.on('end', () => {
            const newText = decodeURIComponent(body.split('=')[1]).replace(/\+/g, ' ');
            fs.appendFileSync('data.txt', newText + '\n'); // Saves new data to file!

            // Redirect back to home page to see the updated list
            res.writeHead(302, { 'Location': '/' });
            res.end();
        });
        return;
    }

    // 2. Read whatever is currently saved in data.txt
    const savedData = fs.existsSync('data.txt') ? fs.readFileSync('data.txt', 'utf8') : 'Nothing saved yet.';

    // 3. Show the form and the saved data on the webpage
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
        <h2>Add Something:</h2>
        <form method="POST">
            <input type="text" name="item" required />
            <button type="submit">Save</button>
        </form>

        <h3>Saved Data in File:</h3>
        <pre>${savedData}</pre>
    `);
});

server.listen(3000, () => console.log('Open http://localhost:3000'));

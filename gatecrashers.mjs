import { createServer } from 'http';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { Buffer } from 'buffer';

// Define allowed usernames and password
const allowedUsers = ['Caleb_Squires', 'Tyrique_Dalton', 'Rahima_Young'];
const password = 'abracadabra';

const guestsDir = join(process.cwd(), 'guests');

const server = createServer(async (req, res) => {
    if (req.method === 'POST') {
        const authHeader = req.headers['authorization'];

        // Check if the request has the Authorization header
        if (!authHeader || !authHeader.startsWith('Basic ')) {
            res.writeHead(401, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Authorization Required' }));
            return;
        }

        // Decode the base64 encoded username and password
        const base64Credentials = authHeader.split(' ')[1];
        const credentials = Buffer.from(base64Credentials, 'base64').toString('utf8');
        const [username, receivedPassword] = credentials.split(':');

        // Check if username and password are valid
        if (!allowedUsers.includes(username) || receivedPassword !== password) {
            res.writeHead(401, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Authorization Required' }));
            return;
        }

        // Proceed with handling the guest list update
        const guestName = req.url.slice(1);
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', async () => {
            try {
                // Construct the file path and write the body content as is
                const guestFilePath = join(guestsDir, `${guestName}.json`);
                await writeFile(guestFilePath, body, 'utf8');

                // Respond with 201 Created
                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(body);
            } catch (err) {
                // If any error occurs, respond with 500 Server Error
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'server failed' }));
            }
        });
    } else {
        // Handle method not allowed (other than POST)
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'method not allowed' }));
    }
});

const PORT = 5000;
server.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});

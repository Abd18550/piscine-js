import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { join } from 'path';

// Define the directory containing guest JSON files
const guestsDir = join(process.cwd(), 'guests');

// Create the server to handle HTTP requests
const server = createServer(async (req, res) => {
    if (req.method === 'GET') {
        // Extract the guest name from the request URL
        const guestName = req.url.slice(1); // Remove the leading '/' from the URL

        // If the guest name is not provided, respond with 404
        if (!guestName) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'guest not found' }));
            return;
        }

        // Construct the file path for the guest JSON file
        const guestFilePath = join(guestsDir, `${guestName}.json`);

        try {
            // Try reading the guest JSON file
            const data = await readFile(guestFilePath, 'utf8');
            const guestInfo = JSON.parse(data);

            // Respond with 200 and the guest information in JSON format
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(guestInfo));
        } catch (err) {
            if (err.code === 'ENOENT') {
                // If the file doesn't exist, respond with 404 (guest not found)
                res.writeHead(404, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'guest not found' }));
            } else {
                // For any other errors, respond with 500 (server error)
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'server failed' }));
            }
        }
    } else {
        // If the request is not GET, respond with 404
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'guest not found' }));
    }
});

// Start the server and listen on port 5000
const PORT = 5000;
server.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});

import http from 'http';
import fs from 'fs';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

// Get the directory name
const __dirname = dirname(fileURLToPath(import.meta.url));

// Define the port
const PORT = 5000;

// Function to handle requests
const requestHandler = (req, res) => {
    if (req.method === 'POST') {
        const guestName = req.url.substring(1);  // Extract guest name from URL
        let body = '';

        // Collect the request data
        req.on('data', chunk => {
            body += chunk.toString();
        });

        // When all data has been received
        req.on('end', () => {
            try {
                // Parse the body as JSON
                const guestData = JSON.parse(body);

                // Save or replace the guest's data in a JSON file
                const filePath = `${__dirname}/guests/${guestName}.json`;

                fs.writeFile(filePath, JSON.stringify(guestData, null, 2), (err) => {
                    if (err) {
                        res.writeHead(500, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({ error: 'server failed' }));
                    } else {
                        res.writeHead(201, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify(guestData));
                    }
                });
            } catch (e) {
                // Handle JSON parsing error
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'server failed' }));
            }
        });
    } else {
        // Respond with 404 if method is not POST
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'not found' }));
    }
};

// Create and start the server
const server = http.createServer(requestHandler);

server.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});

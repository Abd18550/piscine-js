import { createServer } from 'http';
import { writeFile } from 'fs/promises';
import { join } from 'path';

// Define the directory to store guest JSON files
const guestsDir = join(process.cwd(), 'guests');

// Create the server to handle POST requests for adding/updating guests
const server = createServer(async (req, res) => {
    if (req.method === 'POST') {
        const guestName = req.url.slice(1); // Extract guest name from the URL
        let body = '';

        // Collect the data sent in the POST request body
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', async () => {
            try {
                // Try to parse the incoming JSON body
                const guestData = JSON.parse(body);

                // Construct the path for the guest's JSON file
                const guestFilePath = join(guestsDir, `${guestName}.json`);

                // Write the guest data to the file (create or overwrite)
                await writeFile(guestFilePath, JSON.stringify(guestData, null, 2), 'utf8');

                // Respond with 201 and the guest data
                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(guestData));
            } catch (err) {
                // If the body is not valid JSON, respond with 500 and an error message
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'server failed' }));
            }
        });
    } else {
        // If the request is not POST, respond with 404 (method not allowed)
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'method not allowed' }));
    }
});

// Start the server and listen on port 5000
const PORT = 5000;
server.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});

import { createServer } from 'http';
import { writeFile } from 'fs/promises';
import { join } from 'path';

const guestsDir = join(process.cwd(), 'guests');

const server = createServer(async (req, res) => {
    if (req.method === 'POST') {
        const guestName = req.url.slice(1);
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', async () => {
            try {
                // Attempt to parse the request body as JSON
                const guestData = JSON.parse(body);

                // Construct the file path and write the guest data to it
                const guestFilePath = join(guestsDir, `${guestName}.json`);
                await writeFile(guestFilePath, JSON.stringify(guestData, null, 2), 'utf8');

                // Respond with 201 Created
                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(guestData));
            } catch (err) {
                // If body is not valid JSON, return a 400 Bad Request
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'invalid JSON' }));
            }
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'method not allowed' }));
    }
});

const PORT = 5000;
server.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});

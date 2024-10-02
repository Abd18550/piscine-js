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
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'method not allowed' }));
    }
});

const PORT = 5000;
server.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});

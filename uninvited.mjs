import http from 'http';
import { writeFile } from 'fs/promises';

// Create a server
const server = http.createServer(async (req, res) => {
  if (req.method === 'POST') {
    // Extract the guest's name from the URL path
    const guestName = req.url.slice(1); // Remove the leading '/'
    if (!guestName) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Guest name missing in URL' }));
      return;
    }

    // Collect request data
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', async () => {
      try {
        const guestData = JSON.parse(body); // Parse the request body as JSON

        // Write the JSON file (guestName.json)
        await writeFile(`./guests/${guestName}.json`, JSON.stringify(guestData, null, 2));

        // Send a success response
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(guestData));
      } catch (error) {
        // Handle any server or parsing errors
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'server failed' }));
      }
    });
  } else {
    // If the method is not POST, respond with a 405 Method Not Allowed
    res.writeHead(405, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Method not allowed' }));
  }
});

// Start listening on port 5000
server.listen(5000, () => {
  console.log('Server is listening on port 5000');
});

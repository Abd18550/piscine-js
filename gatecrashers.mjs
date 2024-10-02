import http from 'http';
import fs from 'fs';
import { Buffer } from 'buffer';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

// Allowed users and password
const allowedUsers = {
  Caleb_Squires: 'abracadabra',
  Tyrique_Dalton: 'abracadabra',
  Rahima_Young: 'abracadabra'
};

// Get the directory name of the current module and set the default guests directory
const __dirname = dirname(fileURLToPath(import.meta.url));
let GUESTS_DIR = join(__dirname, 'guests'); // Default directory

// Function to start the server with configurable base directory
export const startServer = (port = 5000, baseDir = GUESTS_DIR) => {
  GUESTS_DIR = baseDir; // Update the guest directory to the provided one

  const server = http.createServer((req, res) => {
    // Handle Basic Authentication
    const auth = req.headers['authorization'];

    if (!auth) {
      res.writeHead(401, { 'Content-Type': 'application/json', 'WWW-Authenticate': 'Basic' });
      res.end(JSON.stringify({ message: 'Authorization Required' }));
      return;
    }

    // Decode the Base64 authorization header
    const credentials = Buffer.from(auth.split(' ')[1], 'base64').toString().split(':');
    const username = credentials[0];
    const password = credentials[1];

    // Validate credentials
    if (!allowedUsers[username] || allowedUsers[username] !== password) {
      res.writeHead(401, { 'Content-Type': 'application/json', 'WWW-Authenticate': 'Basic' });
      res.end(JSON.stringify({ message: 'Authorization Required' }));
      return;
    }

    // Handle POST requests
    if (req.method === 'POST') {
      const guestName = req.url.slice(1); // Extract guest name from the URL

      let body = '';
      req.on('data', (chunk) => {
        body += chunk.toString();
      });

      req.on('end', () => {
        // Parse and save the body as JSON
        try {
          const guestData = JSON.parse(body);

          // Ensure the guests directory exists
          if (!fs.existsSync(GUESTS_DIR)) {
            fs.mkdirSync(GUESTS_DIR);
          }

          const filePath = join(GUESTS_DIR, `${guestName}.json`);

          fs.writeFile(filePath, JSON.stringify(guestData, null, 2), (err) => {
            if (err) {
              res.writeHead(500, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ message: 'Internal Server Error' }));
              return;
            }

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(guestData));
          });
        } catch (error) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ message: 'Invalid JSON' }));
        }
      });
    } else {
      res.writeHead(405, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Method Not Allowed' }));
    }
  });

  server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });

  return server;
};

import { readFile, writeFile } from 'fs/promises';
import { join } from 'path';

const cypher = async () => {
    const [filePath, action, newFileName] = process.argv.slice(2);

    if (!filePath || !action) {
        console.log('Usage: node tell-it-cypher.mjs <file-path> <encode/decode> [new-file-name.ext]');
        return;
    }

    try {
        // Read the file content
        const fileContent = await readFile(filePath, 'utf8');

        let result;
        let outputFileName;

        if (action === 'encode') {
            // Encode the file content to Base64
            const buffer = Buffer.from(fileContent, 'utf8');
            result = buffer.toString('base64');
            outputFileName = newFileName || 'cypher.txt';
        } else if (action === 'decode') {
            // Decode the file content from Base64
            const buffer = Buffer.from(fileContent, 'base64');
            result = buffer.toString('utf8');
            outputFileName = newFileName || 'clear.txt';
        } else {
            console.log('Invalid action. Use "encode" or "decode".');
            return;
        }

        // Write the result to the output file
        const outputPath = join(process.cwd(), outputFileName);
        await writeFile(outputPath, result, 'utf8');
        console.log(`${action === 'encode' ? 'Encoded' : 'Decoded'} content saved to ${outputFileName}`);
    } catch (err) {
        console.error('Error:', err.message);
    }
};

// Run the cypher function
cypher();

// tell-me-how-many.mjs

import { readdir } from 'fs/promises';

// Get the directory path from the command line arguments
const dirPath = process.argv[2] || '.'; // Use current directory if no argument is passed

// Function to count entries in a directory
const countEntriesInDirectory = async (path) => {
    try {
        // Read the directory entries
        const entries = await readdir(path);
        // Print the number of entries (output only the number)
        console.log(entries.length);
    } catch (error) {
        console.error(`Error reading directory "${path}":`, error.message);
        process.exit(1); // Exit with an error code
    }
};

// Call the function to count entries in the specified directory
countEntriesInDirectory(dirPath);

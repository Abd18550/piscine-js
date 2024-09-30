// Import the necessary modules
import { readdir } from 'fs/promises';
import { join } from 'path';

// Function to extract and format the guest name from the filename
const formatGuestName = (filename) => {
    const [firstName, lastName] = filename.split('_');
    return `${lastName} ${firstName}`;
};

// Main function to get guest names and print them
const printGuestList = async (directoryPath) => {
    try {
        // Read the files in the provided directory
        const files = await readdir(directoryPath);

        // Filter out any non-guest files if necessary (optional)
        // You can add file extension filters here if filenames have extensions

        // Format guest names and sort them alphabetically by last name
        const guestNames = files
            .map(file => formatGuestName(file.slice(0, file.indexOf('.')))) // Remove file extension
            .sort();

        // Print each guest in the required format
        guestNames.forEach((guest, index) => {
            console.log(`${index + 1}. ${guest}`);
        });

    } catch (err) {
        console.error('Error reading directory:', err.message);
    }
};

// Get the directory path from command-line arguments
const directoryPath = process.argv[2];

// Call the main function if a directory path is provided
if (directoryPath) {
    printGuestList(directoryPath);
} else {
    console.log('Please provide a directory path.');
}

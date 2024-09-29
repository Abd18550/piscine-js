// tell-me-who.mjs

import { readdir, readFile } from 'fs/promises';
import { join } from 'path';

// Get the directory path from the command line arguments
const dirPath = process.argv[2];

// Function to read guest names from files in the directory
const getGuestNames = async (path) => {
    try {
        // Read the directory entries
        const files = await readdir(path);
        console.log(`Files in directory: ${files}`); // Log files found
        
        // Create an array of promises to read each file
        const filePromises = files.map(async (file) => {
            const filePath = join(path, file);
            const content = await readFile(filePath, 'utf-8');
            console.log(`Contents of "${file}": ${content}`); // Log file contents
            
            try {
                const guestData = JSON.parse(content); // Parse the JSON content
                return `${guestData.firstName} ${guestData.lastName}`; // Return formatted name
            } catch (parseError) {
                console.error(`Error parsing JSON from file "${file}": ${parseError.message}`);
                return null; // Return null for invalid files
            }
        });

        // Resolve all promises to get the guest names
        const guests = await Promise.all(filePromises);
        return guests.filter(Boolean); // Filter out any null values
    } catch (error) {
        console.error(`Error reading directory "${path}":`, error.message);
        process.exit(1); // Exit with an error code
    }
};

// Function to format and print guest names
const printGuestNames = (guests) => {
    // Sort the names in ascending order
    guests.sort((a, b) => a.localeCompare(b));
    
    // Print the formatted names
    guests.forEach((guest, index) => {
        const [firstname, lastname] = guest.split(' ');
        console.log(`${index + 1}. ${lastname} ${firstname}`);
    });
};

// Main function to execute the script
const main = async () => {
    if (!dirPath) {
        console.error('Please provide a directory path as an argument.');
        process.exit(1);
    }
    
    const guests = await getGuestNames(dirPath);
    printGuestNames(guests);
};

// Call the main function to run the script
main();

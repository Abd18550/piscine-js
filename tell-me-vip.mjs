import { readdir, readFile, writeFile } from 'fs/promises';
import { join } from 'path';

// Function to extract and format guest name
const formatGuestName = (guest) => {
    const [firstName, lastName] = guest.name.split('_');
    return `${lastName} ${firstName}`;
};

// Main function to filter VIP guests and save them in vip.txt
const saveVIPList = async (directoryPath) => {
    try {
        // Read the contents of the provided directory
        const files = await readdir(directoryPath);
        
        // If no files in directory, create an empty vip.txt file
        if (files.length === 0) {
            const vipFilePath = join(directoryPath, 'vip.txt');
            await writeFile(vipFilePath, '', 'utf8');
            console.log('No guests found, created an empty vip.txt.');
            return;
        }

        // Assuming there is a guests.json file, find the file
        const guestFile = files.find(file => file.endsWith('.json'));
        if (!guestFile) {
            // Create an empty vip.txt file if no JSON file found
            const vipFilePath = join(directoryPath, 'vip.txt');
            await writeFile(vipFilePath, '', 'utf8');
            console.log('No guests.json found, created an empty vip.txt.');
            return;
        }

        // Read the guests.json file
        const data = await readFile(join(directoryPath, guestFile), 'utf8');
        const guests = JSON.parse(data);

        // Filter the guests who responded 'YES'
        const vipGuests = guests.filter(guest => guest.status === 'YES');

        // Sort the VIP guests by last name first
        const sortedGuests = vipGuests
            .map(guest => formatGuestName(guest))
            .sort();

        // Format the guests for output
        const formattedGuests = sortedGuests
            .map((guest, index) => `${index + 1}. ${guest}`)
            .join('\n');

        // Save the formatted guests to a file called vip.txt
        const vipFilePath = join(directoryPath, 'vip.txt');
        await writeFile(vipFilePath, formattedGuests, 'utf8');

        console.log('VIP list has been saved to vip.txt');
        
    } catch (err) {
        console.error('Error processing file:', err.message);
    }
};

// Get the directory path from command-line arguments
const directoryPath = process.argv[2];

// Call the main function if a path is provided
if (directoryPath) {
    saveVIPList(directoryPath);
} else {
    console.log('Please provide a directory path.');
}

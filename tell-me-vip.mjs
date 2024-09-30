// Import necessary modules
import { readFile, writeFile } from 'fs/promises';
import { join } from 'path';

// Function to extract and format guest name
const formatGuestName = (guest) => {
    const [firstName, lastName] = guest.name.split('_');
    return `${lastName} ${firstName}`;
};

// Main function to filter VIP guests and save them in vip.txt
const saveVIPList = async (jsonFilePath) => {
    try {
        // Read the JSON file containing the guest list
        const data = await readFile(jsonFilePath, 'utf8');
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
        const vipFilePath = join(process.cwd(), 'vip.txt');
        await writeFile(vipFilePath, formattedGuests, 'utf8');

        console.log('VIP list has been saved to vip.txt');
        
    } catch (err) {
        console.error('Error processing file:', err.message);
    }
};

// Get the path to the JSON file from the command-line arguments
const jsonFilePath = process.argv[2];

// Call the main function if a path is provided
if (jsonFilePath) {
    saveVIPList(jsonFilePath);
} else {
    console.log('Please provide the path to the JSON file.');
}

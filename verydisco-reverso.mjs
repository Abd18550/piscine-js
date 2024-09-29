import { promises as fs } from 'fs';
// Function to decipher from "very disco" mode
function decipherDiscoWord(word) {
    const halfLength = Math.floor(word.length / 2);  // Use Math.floor here for reversing the correct way
    const secondHalf = word.slice(0, halfLength);  // Reverse the order here
    const firstHalf = word.slice(halfLength);
    return firstHalf + secondHalf;
}
// Main function to read the file and process its content
async function main() {
    const fileName = process.argv[2];
    try {
        const fileContent = await fs.readFile(fileName, 'utf-8');
        
        const decipheredContent = fileContent
            .split(' ')  // Split into words
            .map(decipherDiscoWord)  // Apply reverse transformation
            .join(' ');  // Join the words back
        console.log(decipheredContent);  // Output the deciphered content
    } catch (error) {
        console.error(`Error reading file: ${error.message}`);
    }
}
// Run the main function
main();
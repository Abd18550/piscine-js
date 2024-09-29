// Step 1: Import the file system module
import { writeFile } from 'fs';
// Step 2: Get the command line argument (the sentence or word)
const input = process.argv[2];
// Step 3: Check if input is provided
if (!input) {
  console.error("Please provide a word or sentence to make it very disco!");
  process.exit(1);
}
// Step 4: Split the input into words
const words = input.split(' ');
// Step 5: Process each word
const veryDiscoWords = words.map(word => {
  const middle = Math.ceil(word.length / 2);
  const firstHalf = word.slice(0, middle);
  const secondHalf = word.slice(middle);
  
  // Step 6: Concatenate the halves in reverse order
  return secondHalf + firstHalf;
});
// Step 7: Join the words back into a sentence
const result = veryDiscoWords.join(' ');
// Step 8: Write the result to the file verydisco-forever.txt
writeFile('verydisco-forever.txt', result, (err) => {
  if (err) {
    console.error("Error writing to file:", err);
  } else {
    console.log("The disco text has been written to verydisco-forever.txt");
  }
});
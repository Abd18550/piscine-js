// verydisco.mjs

// Get the first command line argument after the program name
const input = process.argv[2];

// Function to make a word very disco
const makeVeryDisco = (word) => {
    // Calculate the split point
    const splitIndex = Math.ceil(word.length / 2);
    // Slice the word into two chunks
    const firstChunk = word.slice(0, splitIndex);
    const secondChunk = word.slice(splitIndex);
    // Return the concatenated chunks in reverse order
    return secondChunk + firstChunk;
};

// Split the input into words
const words = input.split(' ');
// Map each word to its "very disco" version
const discoWords = words.map(makeVeryDisco);
// Join the modified words back into a sentence
const result = discoWords.join(' ');

// Display the result in the console
console.log(result);

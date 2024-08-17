function groupPrice(dataSet) {
    // Regular expression to match prices, including currency symbols and optional thousands separators
    const priceRegex = /(\$|€|£)?(\d{1,3}(?:,\d{3})*)(?:\.(\d{2}))?\b/g;

    // Array to hold the results
    const results = [];

    // Match prices in the dataSet
    let match;
    while ((match = priceRegex.exec(dataSet)) !== null) {
        // Construct the full price string
        const currency = match[1] || ''; // Currency symbol (if any)
        const integerPart = match[2].replace(/,/g, ''); // Integer part, removing commas
        const decimalPart = match[3] || '00'; // Decimal part, defaulting to '00' if not present

        // Construct the full price string with currency symbol
        const fullMatch = currency + integerPart + (decimalPart ? `.${decimalPart}` : '');

        // Construct breakdown array for this price
        const breakdown = [fullMatch, integerPart, decimalPart];
        results.push(breakdown);
    }

    // Return the results, or an empty array if no matches found
    return results;
}

// Example usage
const dataSet = 'The price of the cereals is $4.00.';
console.log(groupPrice(dataSet));

function groupPrice(dataSet) {
    // Regular expression to match prices in the format: $1,234.56, $1234.56, $1234, $1.56, etc.
    const priceRegex = /\b(\$|€|£)?(\d{1,3}(?:,\d{3})*|\d+)(\.\d{2})?\b/g;

    // Array to hold the results
    const results = [];

    // Match prices in the dataSet
    let match;
    while ((match = priceRegex.exec(dataSet)) !== null) {
        // Capture the full match and breakdown
        const fullMatch = match[0]; // Entire matched price
        const currency = match[1] || ''; // Currency symbol (if any)
        const integerPart = match[2]; // Integer part of the price
        const decimalPart = match[3] || ''; // Decimal part of the price (if any)

        // Construct breakdown array for this price
        const breakdown = [fullMatch, currency, integerPart, decimalPart];
        results.push(breakdown);
    }

    // Return the results, or an empty array if no matches found
    return results;
}

// Example usage
const dataSet = "The prices are $1,234.56, €789.01, and £12.34. Some other prices: $1,000 and $9.99.";
console.log(groupPrice(dataSet));

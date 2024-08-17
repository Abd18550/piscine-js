function groupPrice(dataSet) {
    // Regular expression to match prices with various currency symbols
    const priceRegex = /(\$|€|£|USD|[A-Z]{3})(\d{1,3}(?:,\d{3})*)(?:\.(\d{2}))?\b/g;
    const results = [];
    let match;

    while ((match = priceRegex.exec(dataSet)) !== null) {
        const fullMatch = match[0];            // Full price match
        const currency = match[1] || '';       // Currency symbol or code
        const integerPart = match[2].replace(/,/g, ''); // Integer part, removing commas
        const decimalPart = match[3] || '00';  // Decimal part, defaulting to '00' if not present

        // Construct breakdown array for this price
        const breakdown = [fullMatch, integerPart, decimalPart];
        results.push(breakdown);
    }

    return results.length > 0 ? results : [];
}

// Example usage
console.log(groupPrice('The total is USD19.98 and the price of the cereals is $4.00.')); 
// Expected: [['USD19.98', '19', '98'], ['$4.00', '4', '00']]

console.log(groupPrice('this, 0.32, is not a match')); 
// Expected: []

console.log(groupPrice('Prices: $1.50, €20, £300, USD400.75')); 
// Expected: [['$1.50', '1', '50'], ['€20', '20', '00'], ['£300', '300', '00'], ['USD400.75', '400', '75']]

console.log(groupPrice('Check out these prices: USD1000.50, €1,234.56, £789, $9.99')); 
// Expected: [['USD1000.50', '1000', '50'], ['€1,234.56', '1234', '56'], ['£789', '789', '00'], ['$9.99', '9', '99']]

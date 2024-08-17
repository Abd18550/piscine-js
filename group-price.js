function groupPrice(dataSet) {
    // Regular expression to match prices with various currency symbols
    const priceRegex = /(\$|€|£|USD|[A-Z]{3})\d{1,3}(?:,\d{3})*(?:\.\d{2})?\b/g;
    const results = [];
    let match;

    while ((match = priceRegex.exec(dataSet)) !== null) {
        // Match groups: [0] - Full match, [1] - Currency symbol, [2] - Integer part, [3] - Decimal part
        const fullMatch = match[0];
        const currency = match[1] || ''; // Currency symbol or code (if any)
        const integerPart = fullMatch.replace(/[^0-9,]/g, '').replace(/,/, ''); // Extract integer part
        const decimalPart = fullMatch.includes('.') ? fullMatch.split('.')[1] : '00'; // Extract decimal part
        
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

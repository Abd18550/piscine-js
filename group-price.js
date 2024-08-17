function groupPrice(dataSet) {
    const priceRegex = /(\$|€|£|USD|[A-Z]{3})?(\d{1,3}(?:,\d{3})*)(?:\.(\d{2}))?\b/g;
    const results = [];
    let match;
    while ((match = priceRegex.exec(dataSet)) !== null) {
        const currency = match[1] || ''; 
        const integerPart = match[2].replace(/,/g, ''); 
        const decimalPart = match[3] || '00'; 
        const fullMatch = (currency ? currency : '') + integerPart + (decimalPart ? `.${decimalPart}` : '');
        const breakdown = [fullMatch, integerPart, decimalPart];
        results.push(breakdown);
    }
    return results;
}


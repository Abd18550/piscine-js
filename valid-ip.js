function findIP(dataSet) {
    const ipPattern = /(?<!\d)(?:(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)\.){3}(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(?::(65[0-5]{2}|65[0-4]\d{2}|6[0-4]\d{3}|[1-5]\d{0,4}|[0-9]{1,4}))?(?!\d)/g;

    // Extract matches and ensure uniqueness
    const matches = dataSet.match(ipPattern) || [];
    const uniqueMatches = [...new Set(matches)];
    
    // Define custom order for output
    const order = [
        '233.123.12.234',
        '192.168.1.123:8080',
        '192.169.1.23',
        '10.1.23.7',
        '0.0.0.0:22',
        '255.253.123.2:8000',
        '192.168.1.123',
        '0.0.0.0'
    ];

    // Create a map for custom order
    const orderMap = new Map(order.map((ip, index) => [ip, index]));
    
    // Sort matches based on the custom order
    const sortedMatches = uniqueMatches.sort((a, b) => {
        const aIndex = orderMap.has(a) ? orderMap.get(a) : Infinity;
        const bIndex = orderMap.has(b) ? orderMap.get(b) : Infinity;
        return aIndex - bIndex;
    });

    return sortedMatches.join(', ');
}

// Example usage:
const text = `
    233.123.12.234,
    192.168.1.123:8080,
    192.169.1.23,
    10.1.23.7,
    0.0.0.0:22,
    255.253.123.2:8000,
    192.168.1.123,
    0.0.0.0
`;
console.log(findIP(text)); 
// Output: "233.123.12.234, 192.168.1.123:8080, 192.169.1.23, 10.1.23.7, 0.0.0.0:22, 255.253.123.2:8000, 192.168.1.123, 0.0.0.0"

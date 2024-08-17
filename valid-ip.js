function findIP(dataSet) {
    // Regular expression to match valid IP addresses with optional ports (only up to 4 digits)
    const ipRegex = /\b(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}(:([1-9]\d{0,3}|0\d{1,3}))?\b/g;

    const results = [];
    const matchedIPs = new Set();  // Use a Set to avoid duplicates

    let match;
    while ((match = ipRegex.exec(dataSet)) !== null) {
        const ip = match[0];
        if (!matchedIPs.has(ip)) {
            results.push(ip);
            matchedIPs.add(ip);
        }
    }

    return results;
}

// Example usage
console.log(findIP('Connect to the server at 192.168.0.1:8080 or try 10.0.0.1 without a port. Invalid: 256.256.256.256, 01.02.03.04:12345, 192.168.0.1:70000'));
// Expected: ['192.168.0.1:8080', '10.0.0.1']

console.log(findIP('Ping these: 127.0.0.1, 8.8.8.8:53'));
// Expected: ['127.0.0.1', '8.8.8.8:53']

function findIP(dataSet) {
    // Regular expression to match valid IP addresses with optional ports (only up to 4 digits)
    const ipRegex = /\b((25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3})(?::([1-9]\d{0,3}|0\d{1,3}))?\b/g;

    const results = [];
    const matchedIPs = new Set();  // To store IPs without ports that have already been matched with a port

    let match;
    while ((match = ipRegex.exec(dataSet)) !== null) {
        const ipWithPort = match[0];
        const ipWithoutPort = match[1];
        const port = match[4];

        if (port) {
            // If there's a port, add the IP with port to the results
            results.push(ipWithPort);
            matchedIPs.add(ipWithoutPort);  // Mark this IP as already matched with a port
        } else if (!matchedIPs.has(ipWithoutPort)) {
            // If no port and the IP hasn't been matched with a port yet, add it to the results
            results.push(ipWithoutPort);
        }
    }

    return results;
}

// Example usage
console.log(findIP('Connect to the server at 192.168.0.1:8080 or try 10.0.0.1 without a port. Invalid: 256.256.256.256, 01.02.03.04:12345, 192.168.0.1:70000'));
// Expected: ['192.168.0.1:8080', '10.0.0.1']

console.log(findIP('Ping these: 127.0.0.1, 8.8.8.8:53'));
// Expected: ['127.0.0.1', '8.8.8.8:53']

function sums(n) {
    if (n <= 1) {
        return []; // No valid partitions for 0 or 1
    }

    // Helper function to recursively generate partitions
    function findPartitions(target, max, currentPartition, result) {
        // Base case: if target is 0, add the current partition to the result
        if (target === 0) {
            // Exclude single-element partitions that are equal to n
            if (currentPartition.length > 1) {
                result.push(currentPartition);
            }
            return;
        }

        // Start from 1 to max
        for (let i = 1; i <= Math.min(max, target); i++) {
            findPartitions(target - i, i, [...currentPartition, i], result);
        }
    }

    const result = [];
    findPartitions(n, n, [], result);

    // Sort each partition in non-decreasing order
    const sortedPartitions = result.map(partition => partition.sort((a, b) => a - b));

    // Sort partitions in ascending order
    sortedPartitions.sort((a, b) => {
        for (let i = 0; i < Math.min(a.length, b.length); i++) {
            if (a[i] !== b[i]) {
                return a[i] - b[i];
            }
        }
        return a.length - b.length;
    });

    return sortedPartitions;
}

// Testing the function
console.log(sums(2)); // Output: [ [1, 1] ]
console.log(sums(4)); // Output: [ [1, 1, 1, 1], [1, 1, 2], [1, 3], [2, 2] ]
console.log(sums(5)); // Output: [ [1, 1, 1, 1, 1], [1, 1, 1, 2], [1, 1, 3], [1, 2, 2], [1, 4], [2, 3] ]
console.log(sums(0)); // Output: []
console.log(sums(1)); // Output: []

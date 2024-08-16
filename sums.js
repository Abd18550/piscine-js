function sums(n) {
    if (n <= 1) {
        return []; // No partitions for 0 or 1 that meet the criteria
    }

    // Helper function to recursively generate partitions
    function findPartitions(target, max, currentPartition, result) {
        // Base case: if target is 0, add the current partition to the result
        if (target === 0) {
            result.push(currentPartition);
            return;
        }

        // Start from the previous number in the partition or the max value
        for (let i = Math.min(max, target); i >= 1; i--) {
            findPartitions(target - i, i, [...currentPartition, i], result);
        }
    }

    const result = [];
    findPartitions(n, n - 1, [], result); // Start with n - 1 to exclude the full number as a partition

    // No need to sort individual partitions since they are built in non-increasing order
    return result;
}



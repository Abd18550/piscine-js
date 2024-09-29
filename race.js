const some = (promises, count) => {
    if (!promises.length || count === 0) {
      return Promise.resolve([]); // Return an empty array for empty input or count 0
    }
  
    return new Promise((resolve) => {
      const resolvedValues = new Array(promises.length).fill(undefined); // Initialize array to hold resolved values
      let resolvedCount = 0; // Track how many promises have resolved
  
      promises.forEach((promise, index) => {
        Promise.resolve(promise)
          .then((value) => {
            // Only add to resolved values if we haven't met the count
            if (resolvedCount < count) {
              resolvedValues[index] = value; // Store the resolved value at the original index
              resolvedCount++;
              // Resolve once we have the required count of results
              if (resolvedCount === count) {
                resolve(resolvedValues.slice(0, count)); // Return only the resolved part
              }
            }
          })
          .catch(() => {
            // Handle rejected promises as undefined
            if (resolvedCount < count) {
              resolvedValues[index] = undefined; // Store undefined for rejected promises at the original index
              resolvedCount++;
              // Resolve once we have the required count of results
              if (resolvedCount === count) {
                resolve(resolvedValues.slice(0, count)); // Return only the resolved part
              }
            }
          });
      });
    });
  };
  
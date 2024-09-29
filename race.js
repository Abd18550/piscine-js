// 1. Implementing race function, similar to Promise.race
const race = (promises) => {
    return new Promise((resolve, reject) => {
      // Iterate over each promise and attach resolve/reject handlers
      promises.forEach(promise => {
        Promise.resolve(promise) // Ensure any value or promise works
          .then(resolve)          // Resolve the outer promise when the first one resolves
          .catch(reject);         // Reject if any promise fails first
      });
    });
  };
  
  // 2. Implementing some function, which returns the first count resolved values
  const some = (promises, count) => {
    if (!promises.length || count === 0) {
      return Promise.resolve([]);  // Return an empty array for empty input or count 0
    }
  
    return new Promise((resolve, reject) => {
      const resolvedValues = [];  // Store resolved values in the order they resolve
      let resolvedCount = 0;      // Track how many promises have resolved
  
      promises.forEach((promise) => {
        Promise.resolve(promise)
          .then((value) => {
            if (resolvedCount < count) {
              resolvedValues.push(value);  // Push resolved value
              resolvedCount++;
              if (resolvedCount === count) {
                resolve(resolvedValues);  // Resolve as soon as we have `count` results
              }
            }
          })
          .catch(() => {
            if (resolvedCount < count) {
              resolvedValues.push(undefined); // Handle rejected promises as undefined
              resolvedCount++;
              if (resolvedCount === count) {
                resolve(resolvedValues);  // Resolve when the required number of results is reached
              }
            }
          });
      });
    });
  };
  
  // Example wait function for testing
  const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
  
  // Example promises for testing
  const p1 = wait(1);
  const p2 = wait(50);
  const p3 = Promise.resolve(5);
  
  // Testing race function
  race([p1, p2, p3]).then(console.log); // Should log '5', as it resolves first
  
  // Testing some function with the test case
  const start = Date.now();
  some([p1, p2, p3], 2).then(result => {
    if (Date.now() - start > 5) {
      throw new Error("That's too long!");
    }
    console.log(result);  // Should log [undefined, 5] in the correct order
  });
  
  // Test case: empty array returns an empty array
  some([], 10).then(result => console.log(result)); // Should log []
  
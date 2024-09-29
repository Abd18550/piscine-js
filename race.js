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
      const resolvedValues = Array(promises.length).fill(undefined);  // Preserve order with placeholders
      let totalResolved = 0;
  
      promises.forEach((promise, index) => {
        Promise.resolve(promise)
          .then((value) => {
            if (totalResolved < count) {
              resolvedValues[index] = value;  // Preserve order
              totalResolved++;
  
              if (totalResolved === count) {
                // Filter the first `count` resolved values and resolve
                resolve(resolvedValues.filter((val) => val !== undefined).slice(0, count));
              }
            }
          })
          .catch(() => {
            if (totalResolved < count) {
              totalResolved++;
  
              if (totalResolved === count) {
                // Filter the first `count` resolved values and resolve
                resolve(resolvedValues.filter((val) => val !== undefined).slice(0, count));
              }
            }
          });
      });
    });
  };
  
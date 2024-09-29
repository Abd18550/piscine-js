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
      const resolvedValues = [];
      let totalResolved = 0;
      let totalPromises = 0;
  
      promises.forEach((promise) => {
        Promise.resolve(promise)
          .then((value) => {
            resolvedValues.push(value);
            totalResolved++;
            if (totalResolved === count) {
              resolve(resolvedValues);  // Resolve when we get `count` resolved promises
            }
          })
          .catch(() => {
            totalPromises++;
            if (totalPromises + totalResolved === promises.length && totalResolved < count) {
              resolve(resolvedValues);  // Resolve with whatever we have if all are processed
            }
          });
      });
    });
  };
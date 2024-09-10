function neuron(data) {
    let result = { questions: {}, orders: {} };
  
    data.forEach(entry => {
      // Split the string into parts: category and content
      let [prefix, content] = entry.split(' - Response: ');
  
      // Further split to extract "Questions: " or "Orders: " part
      let [type, text] = prefix.split(': ');
  
      // Normalize the text into a key-friendly format (e.g., what_is_ounces)
      let key = text.toLowerCase().replace(/[^a-z0-9]/g, '_');
  
      // Handle questions
      if (type === 'Questions') {
        if (!result.questions[key]) {
          result.questions[key] = { question: text, responses: [] };
        }
        result.questions[key].responses.push(content);
  
      // Handle orders
      } else if (type === 'Orders') {
        if (!result.orders[key]) {
          result.orders[key] = { order: text, responses: [] };
        }
        result.orders[key].responses.push(content);
      }
    });
  
    return result;
  }
  
  // Example usage
  let output = neuron([
    'Questions: what is ounces? - Response: Ounce, unit of weight in the avoirdupois system',
    'Questions: what is ounces? - Response: equal to 1/16 pound (437 1/2 grains)',
    'Questions: what is Mud dauber - Response: Mud dauber is a name commonly applied to a number of wasps',
    'Orders: shutdown! - Response: Yes Sr!',
    'Orders: Quote something! - Response: Pursue what catches your heart, not what catches your eyes.'
  ]);
  
  console.log(output);
  
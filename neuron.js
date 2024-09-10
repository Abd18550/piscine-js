function neuron(data) {
    let result = {};
  
    data.forEach(entry => {
      let [prefix, content] = entry.split(' - Response: ');
      let [type, text] = prefix.split(': ');
      let key = text.toLowerCase().replace(/[^a-z0-9]/g, '_');
  
      // Handle questions
      if (type === 'Questions') {
        if (!result.questions) {
          result.questions = {};
        }
        if (!result.questions[key]) {
          result.questions[key] = { question: text, responses: [] };
        }
        result.questions[key].responses.push(content);
  
      // Handle orders
      } else if (type === 'Orders') {
        if (!result.orders) {
          result.orders = {};
        }
        if (!result.orders[key]) {
          result.orders[key] = { order: text, responses: [] };
        }
        result.orders[key].responses.push(content);
      }
    });
  
    return result;
  }
  
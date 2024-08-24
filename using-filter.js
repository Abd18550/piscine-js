
function filterShortStateName(array) {
    return array.filter(state => state.length < 7);
  }
  function filterStartVowel(array) {
    return array.filter(str => /^[aeiou]/i.test(str));
  }
  function filter5Vowels(array) {
    return array.filter(str => (str.match(/[aeiou]/gi) || []).length >= 5);
  }
  function filter1DistinctVowel(array) {
    return array.filter(str => {
      let distinctVowels = new Set(str.toLowerCase().match(/[aeiou]/g));
      return distinctVowels.size === 1;
    });
  }
  function multiFilter(array) {
    return array.filter(obj => {
      return obj.capital.length >= 8 &&
             !/^[aeiou]/i.test(obj.name) &&
             /[aeiou]/i.test(obj.tag) &&
             obj.region !== 'South';
    });
  }
  console.log(filterShortStateName(['Alabama', 'Ohio', 'California', 'Texas'])); // -> ['Ohio', 'Texas']
  console.log(filterStartVowel(['Alabama', 'Ohio', 'California', 'Texas'])); // -> ['Alabama', 'Ohio']
  console.log(filter5Vowels(['Alabama', 'Ohio', 'California', 'Mississippi'])); // -> ['California']
  console.log(filter1DistinctVowel(['Alabama', 'Ohio', 'California', 'Mississippi'])); // -> ['Alabama', 'Mississippi']
  console.log(multiFilter([
    { capital: 'Sacramento', name: 'California', tag: 'CA', region: 'West' },
    { capital: 'Montgomery', name: 'Alabama', tag: 'AL', region: 'South' },
    { capital: 'Austin', name: 'Texas', tag: 'TX', region: 'South' },
    { capital: 'Albany', name: 'New York', tag: 'NY', region: 'NorthEast' }
  ])); /* -> [
    { capital: 'Sacramento', name: 'California', tag: 'CA', region: 'West' }
  ] */
  console.log(filterStartVowel(['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Ohio', 'Oklahoma', 'Oregon', 'Utah'])); 
  // -> ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Ohio', 'Oklahoma', 'Oregon', 'Utah']
  
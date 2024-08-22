function citiesOnly(arr) {
    return arr.map(obj => obj.city)
}

function upperCasingStates(arr) {
    return array.map(state => state.split(' ').map(word => word[0].toUpperCase() + word.slice(1)).join(' '));
}

function fahrenheitToCelsius(arr) {
    return arr.map(temp => {
        let fer = parseInt(temp)
        let cel = Math.floor((fahrenheit - 32) * 5 / 9)
        return `${cel}°C`

    })
}

function trimTemp(array) {
    return array.map(obj => ({
        ...obj,
        temperature: obj.temperature.replace(/\s+/g, '')
    }));
}

function tempForecasts(array) {
    return array.map(obj => {
        let celsius = Math.floor((parseInt(obj.temperature) - 32) * 5 / 9);
        let state = obj.state.split(' ').map(word => word[0].toUpperCase() + word.slice(1)).join(' ');
        return `${celsius}°Celsius in ${obj.city}, ${state}`;
    });
}
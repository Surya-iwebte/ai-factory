function fahrenheitToCelsius(fahrenheit) {
    if (typeof fahrenheit !== 'number') {
        throw new TypeError('Input must be a number');
    }
    return (fahrenheit - 32) * 5 / 9;
}

module.exports = fahrenheitToCelsius;
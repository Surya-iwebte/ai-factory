function celsiusToFahrenheit(celsius) {
    if (typeof celsius !== 'number') {
        throw new TypeError('Input must be a number');
    }
    return (celsius * 9 / 5) + 32;
}

module.exports = celsiusToFahrenheit;

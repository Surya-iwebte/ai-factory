function assertPrice(value, name) {
    if (value === null || value === undefined) {
        throw new Error(name + ' is required');
    }
    if (typeof value !== 'number' || Number.isFinite(value) === false) {
        throw new Error(name + ' must be a finite number');
    }
    if (value < 0) {
        throw new Error(name + ' must not be negative');
    }
}

function formatSavings(oldPrice, newPrice) {
    assertPrice(oldPrice, 'oldPrice');
    assertPrice(newPrice, 'newPrice');

    // No savings to report; this also keeps oldPrice = 0 out of the division below.
    if (newPrice >= oldPrice) {
        return '';
    }

    const amount = oldPrice - newPrice;
    return 'You save $' + amount.toFixed(2) + ' (' + Math.round((amount / oldPrice) * 100) + '%)';
}

module.exports = { formatSavings };

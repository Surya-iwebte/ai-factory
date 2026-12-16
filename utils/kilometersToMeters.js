function kilometersToMeters(kilometers) {
    if (typeof kilometers !== 'number' || !Number.isFinite(kilometers)) {
        throw new TypeError('kilometersToMeters expects a finite number');
    }
    return kilometers * 1000;
}

module.exports = kilometersToMeters;

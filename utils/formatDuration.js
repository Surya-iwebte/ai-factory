function formatDuration(minutes) {
    if (!(typeof minutes === 'number' && Number.isInteger(minutes) && minutes >= 0)) {
        throw new TypeError('formatDuration expects a non-negative whole number of minutes');
    }

    if (minutes >= 60) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return mins === 0 ? `${hours} h` : `${hours} h ${mins} min`;
    }

    return `${minutes} min`;
}

module.exports = { formatDuration };

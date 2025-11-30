// Official DigiPin Logic
const DIGIPIN_GRID = [
    ['F', 'C', '9', '8'],
    ['J', '3', '2', '7'],
    ['K', '4', '5', '6'],
    ['L', 'M', 'P', 'T']
];

const BOUNDS = {
    minLat: 2.5,
    maxLat: 38.5,
    minLon: 63.5,
    maxLon: 99.5
};

const generateDigiPin = (lat, lon) => {
    lat = parseFloat(lat);
    lon = parseFloat(lon);

    if (isNaN(lat) || isNaN(lon)) throw new Error('Invalid Coordinates provided');
    if (lat < BOUNDS.minLat || lat > BOUNDS.maxLat) throw new Error('Latitude out of India bounds');
    if (lon < BOUNDS.minLon || lon > BOUNDS.maxLon) throw new Error('Longitude out of India bounds');

    let { minLat, maxLat, minLon, maxLon } = BOUNDS;
    let digiPin = '';

    for (let level = 1; level <= 10; level++) {
        const latDiv = (maxLat - minLat) / 4;
        const lonDiv = (maxLon - minLon) / 4;

        let row = 3 - Math.floor((lat - minLat) / latDiv);
        let col = Math.floor((lon - minLon) / lonDiv);

        row = Math.max(0, Math.min(row, 3));
        col = Math.max(0, Math.min(col, 3));

        digiPin += DIGIPIN_GRID[row][col];

        if (level === 3 || level === 6) digiPin += '-';

        maxLat = minLat + latDiv * (4 - row);
        minLat = minLat + latDiv * (3 - row);

        minLon = minLon + lonDiv * col;
        maxLon = minLon + lonDiv;
    }

    return digiPin;
};

module.exports = { generateDigiPin };
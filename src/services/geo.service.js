const axios = require('axios');
const config = require('../config/env');

const BASE_URL = `https://maps.googleapis.com/maps/api/geocode/json`;

const getCoordinates = async (address) => {
    if (!config.googleApiKey) {
        throw new Error("Google Maps API Key is missing in configuration");
    }

    try {
        const response = await axios.get(BASE_URL, {
            params: {
                address: address,
                key: config.googleApiKey,
                region: 'in'
            },
            timeout: 8000
        });

        if (response.data.status === 'OK' && response.data.results.length > 0) {
            const result = response.data.results[0];
            const { lat, lng } = result.geometry.location;
            return {
                lat,
                lon: lng,
                displayName: result.formatted_address,
                method: 'Google Maps Enterprise'
            };
        }
        return null;
    } catch (error) {
        console.error(`Geocoding Error: ${error.message}`);
        return null;
    }
};

module.exports = { getCoordinates };
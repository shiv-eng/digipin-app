const geoService = require('../services/geo.service');
const digiPinService = require('../services/digipin.service');

const processAddress = async (req, res) => {
    try {
        const { address, id } = req.body;

        if (!address) {
            return res.status(400).json({ success: false, message: "Address required" });
        }

        const geoResult = await geoService.getCoordinates(address);

        if (!geoResult) {
            return res.json({
                success: false,
                lat: 'Not Found',
                lon: 'Not Found',
                digipin: 'N/A',
                message: "Address not found in Google Maps"
            });
        }

        const digipin = digiPinService.generateDigiPin(geoResult.lat, geoResult.lon);

        return res.json({
            success: true,
            lat: geoResult.lat,
            lon: geoResult.lon,
            digipin: digipin,
            match_type: geoResult.method,
            formatted_address: geoResult.displayName
        });

    } catch (error) {
        console.error(`[Row ${req.body.id}] Error:`, error.message);
        return res.json({
            success: false,
            lat: null,
            lon: null,
            digipin: 'Error',
            message: error.message
        });
    }
};

module.exports = { processAddress };
const dotenv = require('dotenv');
const path = require('path');

// Load .env file from root directory
dotenv.config({ path: path.join(__dirname, '../../.env') });

module.exports = {
    port: process.env.PORT || 5000,
    googleApiKey: process.env.GOOGLE_MAPS_API_KEY,
    env: process.env.NODE_ENV || 'development',
};
const app = require('./src/app');
const config = require('./src/config/env');

app.listen(config.port, () => {
    console.log(`\n==================================================`);
    console.log(`🚀 DigiPin Enterprise Server running on Port ${config.port}`);
    console.log(`🌍 Environment: ${config.env}`);
    console.log(`🔑 Maps API: ${config.googleApiKey ? 'Loaded' : 'MISSING'}`);
    console.log(`==================================================\n`);
});
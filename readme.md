DigiPin Enterprise Tool

A robust, enterprise-grade web application for generating official India Post DigiPins and precise Google Maps coordinates from Excel address lists.

🚀 Features

Official Algorithm: Uses the exact 10-character grid logic released by the Department of Posts, Government of India.

Precision Geocoding: Powered by Google Maps Geocoding API (Enterprise Grade) for rooftop accuracy, solving the "locality centroid" issue common with free tools.

Batch Processing: Upload Excel (.xlsx) files with hundreds of addresses and process them sequentially.

Smart Retry Logic: Automatically attempts structured queries (Street + City + State) and cleaned address variants to maximize hit rates.

Modern UI: Clean, responsive interface built with Tailwind CSS.

Enterprise Architecture: Modular Node.js backend using Controller-Service-Repository pattern.

🛠️ Tech Stack

Backend: Node.js, Express.js

Frontend: HTML5, Tailwind CSS (via CDN), SheetJS (xlsx), Lucide Icons

Services: Google Maps API, Custom DigiPin Grid Algorithm

📂 Project Structure

/
├── public/                 # Frontend UI
│   └── index.html          # Main application interface
├── src/
│   ├── config/             # Environment configuration
│   │   └── env.js
│   ├── controllers/        # Request handling logic
│   │   └── address.controller.js
│   ├── services/           # Business logic
│   │   ├── digipin.service.js  # Official algorithm
│   │   └── geo.service.js      # Google Maps integration
│   ├── routes/             # API routing
│   │   └── api.js
│   └── app.js              # Express app setup
├── server.js               # Entry point
├── .env                    # Environment variables (API Keys)
└── package.json            # Dependencies


⚡ Quick Start

Prerequisites

Node.js (v14 or higher)

A valid Google Maps Geocoding API Key




Install dependencies:

npm install


Configure Environment:
Create a .env file in the root directory:

PORT=5000
NODE_ENV=development
GOOGLE_MAPS_API_KEY= add google api key


(Replace with your actual API key if different)

Run the Server:

node server.js


Launch:
Open your browser and navigate to:
http://localhost:5000

📖 Usage Guide

Prepare an Excel file (.xlsx) with a column named Address.

Drag and drop the file into the upload zone.

The system will process each row, finding the precise Lat/Long via Google Maps and calculating the 10-digit DigiPin.

Once complete, click Download Result to get the updated Excel file.

🛡️ License

This project implements the open-source DigiPin logic released by the Department of Posts.
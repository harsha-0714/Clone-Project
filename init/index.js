const mongoose = require('mongoose');
const axios = require('axios');
const initData = require('./data');
const listing = require('../models/listing');

const Mongo_URL = "mongodb://127.0.0.1:27017/wanderlust";

main().then(() => {
    console.log("Connected to MongoDB");
}).catch(err => {
    console.log("Error connecting to MongoDB:", err);
}); 
async function main() {
    await mongoose.connect(Mongo_URL);
}

const geocodeLocation = async (location, country) => {
    try {
        const query = `${location}, ${country}`;
        const response = await axios.get(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`,
            { headers: { 'User-Agent': 'WanderLust/1.0' } }
        );
        if (response.data.length > 0) {
            return {
                type: 'Point',
                coordinates: [parseFloat(response.data[0].lon), parseFloat(response.data[0].lat)]
            };
        }
    } catch (err) {
        console.log(`Geocoding failed for ${location}: ${err.message}`);
    }
    return { type: 'Point', coordinates: [0, 0] };
};

const initDB = async () => {
    await listing.deleteMany({});
    
    const listingsWithGeometry = [];
    for (const obj of initData.data) {
        obj.owner = "699e8018ff36d088c532734f";
        obj.geometry = await geocodeLocation(obj.location, obj.country);
        listingsWithGeometry.push(obj);
        console.log(`Geocoded: ${obj.location}, ${obj.country}`);
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    await listing.insertMany(listingsWithGeometry);
    console.log("Database initialized with sample data");
    mongoose.connection.close();
}

initDB();
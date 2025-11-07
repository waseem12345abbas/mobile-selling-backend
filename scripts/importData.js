const mongoose = require('mongoose');
const fs = require('fs').promises;
const path = require('path');

// MongoDB connection string
const uri = "mongodb+srv://waseemabbas654311_db_user:dWgjgO7PsynUyYre@cluster0.uuc09sq.mongodb.net/?retryWrites=true&w=majority";

// Import the Product model
const Product = require('../models/products');

async function importData() {
    try {
        // Connect to MongoDB
        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('Connected to MongoDB Atlas');

        // Read the JSON file
        const jsonPath = path.join(__dirname, '../../clientside/public/api/laptops.json');
        const data = await fs.readFile(jsonPath, 'utf-8');
        const products = JSON.parse(data);

        // Delete existing data
        await Product.deleteMany({});
        console.log('Deleted existing products');

        // Insert new data
        const result = await Product.insertMany(products);
        console.log(`Imported ${result.length} products successfully`);

    } catch (error) {
        console.error('Error importing data:', error);
    } finally {
        // Close the connection
        await mongoose.connection.close();
        console.log('Database connection closed');
    }
}

// Run the import
importData();
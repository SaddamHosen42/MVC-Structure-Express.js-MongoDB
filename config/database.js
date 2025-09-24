const { MongoClient, ServerApiVersion } = require('mongodb');

// Database state
let client = null;
let db = null;
let collections = {};

// Database functions
const connect = async () => {
    try {
        const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.bejl412.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
        
        client = new MongoClient(uri, {
            serverApi: {
                version: ServerApiVersion.v1,
                strict: true,
                deprecationErrors: true,
            }
        });

        await client.connect();
        db = client.db('BuildingManagementSystem');

        // Initialize collections
        collections = {
            users: db.collection('users'),
            apartments: db.collection('apartments'),
            agreements: db.collection('agreements'),
            announcements: db.collection('announcements'),
            coupons: db.collection('coupons'),
            payments: db.collection('payments')
        };

        console.log("Successfully connected to MongoDB!");
        return db;
    } catch (error) {
        console.error('MongoDB connection error:', error);
        throw error;
    }
};

const getCollection = (name) => {
    return collections[name];
};

const close = async () => {
    if (client) {
        await client.close();
    }
};

// Export as Simple Object
module.exports = {
    connect,
    getCollection,
    close
};
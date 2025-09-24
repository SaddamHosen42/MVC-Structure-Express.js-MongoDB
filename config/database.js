const { MongoClient, ServerApiVersion } = require('mongodb');

class Database {
    constructor() {
        this.client = null;
        this.db = null;
        this.collections = {};
    }

    async connect() {
        try {
            const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.bejl412.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
            
            this.client = new MongoClient(uri, {
                serverApi: {
                    version: ServerApiVersion.v1,
                    strict: true,
                    deprecationErrors: true,
                }
            });

            await this.client.connect();
            this.db = this.client.db('BuildingManagementSystem');

            // Initialize collections
            this.collections = {
                users: this.db.collection('users'),
                apartments: this.db.collection('apartments'),
                agreements: this.db.collection('agreements'),
                announcements: this.db.collection('announcements'),
                coupons: this.db.collection('coupons'),
                payments: this.db.collection('payments')
            };

            console.log("Successfully connected to MongoDB!");
            return this.db;
        } catch (error) {
            console.error('MongoDB connection error:', error);
            throw error;
        }
    }

    getCollection(name) {
        return this.collections[name];
    }

    async close() {
        if (this.client) {
            await this.client.close();
        }
    }
}

module.exports = new Database();
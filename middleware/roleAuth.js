const database = require('../config/database');

// Verify admin user middleware
const verifyAdmin = async (req, res, next) => {
    try {
        const email = req.decoded.email;
        const query = { email };
        const usersCollection = database.getCollection('users');
        const user = await usersCollection.findOne(query);
        
        if (!user || user.role !== 'admin') {
            return res.status(403).send({ message: 'Forbidden access' });
        }
        next();
    } catch (error) {
        res.status(500).send({ message: 'Internal server error' });
    }
};

// Verify member user middleware
const verifyMember = async (req, res, next) => {
    try {
        const email = req.decoded.email;
        const query = { email };
        const usersCollection = database.getCollection('users');
        const user = await usersCollection.findOne(query);
        
        if (!user || user.role !== 'member') {
            return res.status(403).send({ message: 'Forbidden access' });
        }
        next();
    } catch (error) {
        res.status(500).send({ message: 'Internal server error' });
    }
};

module.exports = { verifyAdmin, verifyMember };
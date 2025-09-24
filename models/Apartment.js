const database = require('../config/database');
const { ObjectId } = require('mongodb');

const findAll = async (page = 1, limit = 6, minRent = 0, maxRent = Infinity) => {
    const collection = database.getCollection('apartments');
    const skip = (page - 1) * limit;
    const query = {
        rent: { $gte: minRent, $lte: maxRent }
    };

    const total = await collection.countDocuments(query);
    const apartments = await collection
        .find(query)
        .skip(skip)
        .limit(limit)
        .toArray();

    return { total, apartments };
};

const updateStatus = async (id, status) => {
    const collection = database.getCollection('apartments');
    return await collection.updateOne(
        { _id: new ObjectId(id) },
        { $set: { status: status } }
    );
};

const getStats = async () => {
    const collection = database.getCollection('apartments');
    const total = await collection.countDocuments();
    const available = await collection.countDocuments({ status: 'available' });
    const unavailable = await collection.countDocuments({ status: 'unavailable' });

    return { total, available, unavailable };
};

module.exports = {
    findAll,
    updateStatus,
    getStats
};
const database = require('../config/database');
const { ObjectId } = require('mongodb');

const create = async (announcementData) => {
    const collection = database.getCollection('announcements');
    return await collection.insertOne(announcementData);
};

const findAll = async () => {
    const collection = database.getCollection('announcements');
    return await collection
        .find({})
        .sort({ createdAt: -1 })
        .toArray();
};

const deleteById = async (id) => {
    const collection = database.getCollection('announcements');
    return await collection.deleteOne({ _id: new ObjectId(id) });
};

const getTotalCount = async () => {
    const collection = database.getCollection('announcements');
    return await collection.countDocuments();
};

module.exports = {
    create,
    findAll,
    deleteById,
    getTotalCount
};
const database = require('../config/database');
const { ObjectId } = require('mongodb');

const create = async (agreementData) => {
    const collection = database.getCollection('agreements');
    const agreement = {
        ...agreementData,
        status: "pending"
    };
    return await collection.insertOne(agreement);
};

const findByUserEmail = async (email) => {
    const collection = database.getCollection('agreements');
    return await collection.findOne({ userEmail: email });
};

const findAll = async (email = null) => {
    const collection = database.getCollection('agreements');
    const query = email ? { userEmail: email } : {};
    return await collection.find(query).toArray();
};

const updateStatus = async (id, status, acceptDate = null) => {
    const collection = database.getCollection('agreements');
    const updateData = { status };
    if (acceptDate) {
        updateData.acceptDate = acceptDate;
    }
    
    return await collection.updateOne(
        { _id: new ObjectId(id) },
        { $set: updateData }
    );
};

const getPendingCount = async () => {
    const collection = database.getCollection('agreements');
    return await collection.countDocuments({ status: 'pending' });
};

module.exports = {
    create,
    findByUserEmail,
    findAll,
    updateStatus,
    getPendingCount
};
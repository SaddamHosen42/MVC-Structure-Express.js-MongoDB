const database = require('../config/database');

const create = async (paymentData) => {
    const collection = database.getCollection('payments');
    const payment = {
        ...paymentData,
        paymentDate: new Date()
    };
    return await collection.insertOne(payment);
};

const findByUserEmail = async (email) => {
    const collection = database.getCollection('payments');
    return await collection
        .find({ userEmail: email })
        .sort({ createdAt: -1 })
        .toArray();
};

module.exports = {
    create,
    findByUserEmail
};
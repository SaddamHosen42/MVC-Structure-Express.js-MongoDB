const database = require('../config/database');
const { ObjectId } = require('mongodb');

const create = async (couponData) => {
    const collection = database.getCollection('coupons');
    const coupon = {
        ...couponData,
        createdAt: new Date(),
        updatedAt: new Date()
    };
    return await collection.insertOne(coupon);
};

const findByCode = async (code) => {
    const collection = database.getCollection('coupons');
    return await collection.findOne({ code });
};

const findAll = async () => {
    const collection = database.getCollection('coupons');
    return await collection.find({}).toArray();
};

const deleteById = async (id) => {
    const collection = database.getCollection('coupons');
    return await collection.deleteOne({ _id: new ObjectId(id) });
};

const updateAvailability = async (id, isAvailable) => {
    const collection = database.getCollection('coupons');
    return await collection.updateOne(
        { _id: new ObjectId(id) },
        {
            $set: {
                isAvailable: isAvailable,
                updatedAt: new Date()
            }
        }
    );
};

const getActiveCount = async () => {
    const collection = database.getCollection('coupons');
    return await collection.countDocuments({ isAvailable: true });
};

module.exports = {
    create,
    findByCode,
    findAll,
    deleteById,
    updateAvailability,
    getActiveCount
};
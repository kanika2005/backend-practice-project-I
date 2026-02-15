const mongoose = require('mongoose');

const connectDB = async () => {
	const mongoUrl = process.env.MONGODB_URL || process.env.DATABASE_URL;
	if (!mongoUrl) {
		throw new Error('Missing MONGODB_URL or DATABASE_URL in environment');
	}

	await mongoose.connect(mongoUrl);
	console.log('MongoDB connected');
};

module.exports = connectDB;
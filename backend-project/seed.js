const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/CRPMS');
        console.log("Connected to MongoDB for seeding...");

        // Clear existing users to be fresh
        await User.deleteMany({});
        console.log("Cleared existing users.");

        const hashedPassword = await bcrypt.hash('123456', 10);
        
        const user1 = new User({ fullName: 'Adeline Umutesi', username: 'adeline', password: hashedPassword });
        const user2 = new User({ fullName: 'Ange Parfine', username: 'micaparfine', password: hashedPassword });
        
        await user1.save();
        await user2.save();
        
        console.log("Seeded users 'adeline' and 'micaparfine' successfully with password '123456'!");
        process.exit(0);
    } catch (err) {
        console.error("Seeding error:", err);
        process.exit(1);
    }
};

seed();

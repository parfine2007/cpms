const bcrypt = require('bcryptjs');
const User = require('../models/User');

const nameRegex = /^[a-zA-Z\s]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
const normalizeUsername = (username = '') => username.trim().toLowerCase();

exports.register = async (req, res) => {
    try {
        const { password } = req.body;
        const fullName = (req.body.fullName || '').trim();
        const username = normalizeUsername(req.body.username);
        console.log(`[AUTH] Registration request for username: "${username}"`);
        
        if (!fullName) {
            return res.status(400).json({ error: "Full Name is required!" });
        }

        if (!username) {
            return res.status(400).json({ error: "Username is required!" });
        }

        
        if (!nameRegex.test(fullName)) {
            return res.status(400).json({ error: "Full Name must only contain letters and spaces!" });
        }

        // Password strength validation: min 8 chars, 1 upper, 1 lower, 1 digit, 1 special char
        if (!passwordRegex.test(password || '')) {
            return res.status(400).json({ 
                error: "Password must be at least 8 characters, and contain uppercase, lowercase, number, and special character!" 
            });
        }
        
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            console.log(`[AUTH] Registration failed: Username "${username}" already exists.`);
            return res.status(400).json({ error: "Username already exists!" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ fullName, username, password: hashedPassword });
        
        await newUser.save();
        console.log(`[AUTH] Registration successful for user: "${username}"`);
        res.status(201).json({ message: "User registered successfully!" });
    } catch (err) {
        console.error(`[AUTH] Registration error:`, err);
        res.status(500).json({ error: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { password } = req.body;
        const username = normalizeUsername(req.body.username);
        console.log(`[AUTH] Login attempt for username: "${username}"`);

        if (!username || !password) {
            return res.status(400).json({ error: "Username and password are required" });
        }

        const user = await User.findOne({ username });
        
        if (!user) {
            console.log(`[AUTH] Login failed: Username "${username}" not found.`);
            return res.status(401).json({ error: "Invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log(`[AUTH] Login failed: Password mismatch for user "${username}".`);
            return res.status(401).json({ error: "Invalid credentials" });
        }
        
        // Save user session
        req.session.userId = user._id;
        console.log(`[AUTH] Login successful for user: "${username}"`);
        res.json({ message: "Logged in successfully", username: user.username });
    } catch (err) {
        console.error(`[AUTH] Login error:`, err);
        res.status(500).json({ error: err.message });
    }
};

exports.resetPassword = async (req, res) => {
    try {
        const username = normalizeUsername(req.body.username);
        const newPassword = req.body.newPassword;
        console.log(`[AUTH] Password reset request for username: "${username}"`);

        if (!username || !newPassword) {
            return res.status(400).json({ error: "Username and new password are required" });
        }

        if (!passwordRegex.test(newPassword)) {
            return res.status(400).json({
                error: "New password must be at least 8 characters, and contain uppercase, lowercase, number, and special character!"
            });
        }

        const user = await User.findOne({ username });
        if (!user) {
            console.log(`[AUTH] Password reset failed: Username "${username}" not found.`);
            return res.status(404).json({ error: "User not found" });
        }

        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();

        console.log(`[AUTH] Password reset successful for user: "${username}"`);
        res.json({ message: "Password reset completed successfully!" });
    } catch (err) {
        console.error(`[AUTH] Password reset error:`, err);
        res.status(500).json({ error: err.message });
    }
};

exports.logout = (req, res) => {
    console.log(`[AUTH] Logout request received.`);
    req.session.destroy();
    res.json({ message: "Logged out successfully" });
};

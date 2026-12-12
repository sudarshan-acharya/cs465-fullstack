const mongoose = require('mongoose');
const User = require('../models/user');
const passport = require('passport');

const register = async(req, res) => {
    // Validate message to insure that all parameters are present
    if (!req.body.name || !req.body.email || !req.body.password) {
        return res
            .status(400)
            .json({"message": "All fields required"});
    }

    try {
        const user = new User(
            {
                name: req.body.name,       // Set User name
                email: req.body.email,     // Set e-mail address
                password: ''               // Start with empty password
            });
        user.setPassword(req.body.password); // Set user password
        await user.save();

        // Return new user token
        const token = user.generateJWT();
        return res
            .status(201)
            .json({token});
    } catch (err) {
        // Handle database errors
        if (err.code === 11000) {
            return res
                .status(409)
                .json({"message": "Email address already registered"});
        }

        console.error('Registration error:', err);
        return res
            .status(500)
            .json({"message": "Unable to register user"});
    }
};

const login = (req, res) => {
    // Validate message to ensure that email and password are present.
    if (!req.body.email || !req.body.password) {
        return res
            .status(400)
            .json({"message": "All fields required"});
    }

    // Delegate authentication to passport module
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            // Error in Authentication Process
            console.error('Login error:', err);
            return res
                .status(500)
                .json({"message": "Authentication error"});
        }
        if (user) { // Auth succeeded - generate JWT and return to caller
            const token = user.generateJWT();
            return res
                .status(200)
                .json({token});
        } else { // Auth failed return error
            return res
                .status(401)
                .json(info);
        }
    })(req, res);
};

// Export methods that drive endpoints.
module.exports = {
    register,
    login
};

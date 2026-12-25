const express = require('express'); //Express app
const router = express.Router(); //Router logic
const jwt = require('jsonwebtoken'); // Enable JSON Web Tokens

//This is where we import the controllers we will route
const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');


// Method to authenticate our JWT
function authenticateJWT(req, res, next) {

    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        console.log('Auth Header Required but NOT PRESENT!');
        return res.sendStatus(401);
    }

    const headers = authHeader.split(' ');

    if (headers.length !== 2 || headers[0] !== 'Bearer') {
        return res.sendStatus(401);
    }

    const token = headers[1];

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.auth = verified;
        next();
    } catch (err) {
        return res.sendStatus(401);
    }
}


//define route for our registration endpoint
router.route('/register').post(authController.register);

// define route for login endpoint
router
    .route('/login')
    .post(authController.login);

//define route for our trips endpoint
router
    .route('/trips')
    .get(tripsController.tripsList) //Get Method routes triplist
    .post(authenticateJWT, tripsController.tripsAddTrip); //Post Method Adds a Trip

//Get Method routes tripsFindByCode -requires parameter
// PUT Method routes tripsUpdateTrip - requires parameter
// DELETE Method routes tripsDeleteTrip - requires parameter
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(authenticateJWT, tripsController.tripsUpdateTrip)
    .delete(authenticateJWT, tripsController.tripsDeleteTrip);

module.exports = router;

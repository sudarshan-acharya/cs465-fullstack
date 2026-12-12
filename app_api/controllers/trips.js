const mongoose = require('mongoose');
const Trip = require('../models/travlr'); // Register model
const Model = mongoose.model('trips');

// GET: /trips - lists all the trips
const tripsList = async(req, res) => {
    try {
        const q = await Model
            .find({})
            .exec();

        return res
            .status(200)
            .json(q);
    } catch (err) {
        console.error('Error retrieving trips:', err);
        return res
            .status(500)
            .json({ message: 'Unable to retrieve trips' });
    }
};

// GET: /trips/:tripCode - lists a single trip
const tripsFindByCode = async(req, res) => {
    try {
        const q = await Model
            .find({ 'code': req.params.tripCode })
            .exec();

        if(q.length === 0)
        {
            return res
                .status(404)
                .json({ message: 'Trip not found' });
        } else {
            return res
                .status(200)
                .json(q);
        }
    } catch (err) {
        console.error('Error retrieving trip:', err);
        return res
            .status(500)
            .json({ message: 'Unable to retrieve trip' });
    }
};

// POST: /trips - Adds a new Trip
const tripsAddTrip = async(req, res) => {
    try {
        const newTrip = new Trip({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description
        });

        const q = await newTrip.save();

        return res
            .status(201)
            .json(q);
    } catch (err) {
        console.error('Error adding trip:', err);
        return res
            .status(400)
            .json({ message: 'Unable to add trip' });
    }
};

// PUT: /trips/:tripCode - Updates an existing Trip
const tripsUpdateTrip = async(req, res) => {

    // Uncomment for debugging
    console.log(req.params);
    console.log(req.body);

    try {
        const q = await Model
            .findOneAndUpdate(
                { 'code': req.params.tripCode },
                {
                    code: req.body.code,
                    name: req.body.name,
                    length: req.body.length,
                    start: req.body.start,
                    resort: req.body.resort,
                    perPerson: req.body.perPerson,
                    image: req.body.image,
                    description: req.body.description
                }
            )
            .exec();

        if(!q)
        {
            return res
                .status(404)
                .json({ message: 'Trip not found' });
        } else {
            return res
                .status(200)
                .json(q);
        }
    } catch (err) {
        console.error('Error updating trip:', err);
        return res
            .status(400)
            .json({ message: 'Unable to update trip' });
    }
};

// DELETE: /trips/:tripCode - Deletes an existing Trip
const tripsDeleteTrip = async(req, res) => {
    try {
        const q = await Model
            .findOneAndDelete({ 'code': req.params.tripCode })
            .exec();

        if(!q)
        {
            return res
                .status(404)
                .json({ message: 'Trip not found' });
        } else {
            return res
                .status(200)
                .json({ message: 'Trip deleted successfully', trip: q });
        }
    } catch (err) {
        console.error('Error deleting trip:', err);
        return res
            .status(500)
            .json({ message: 'Unable to delete trip' });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};
const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all plants
router.get('/', (req, res) => {
    db.query('SELECT * FROM Plant', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// Add plant
router.post('/', (req, res) => {
    const { Name, Category, Price } = req.body;

    db.query(
        'INSERT INTO Plant (Name, Category, Price) VALUES (?, ?, ?)',
        [Name, Category, Price],
        (err) => {
            if (err) return res.status(500).send(err);
            res.json({ message: 'Plant added' });
        }
    );
});

// UPDATE plant
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { Name, Category, Price } = req.body;

    db.query(
        'UPDATE Plant SET Name=?, Category=?, Price=? WHERE Plant_ID=?',
        [Name, Category, Price, id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.json({ message: 'Plant updated' });
        }
    );
});

// DELETE plant
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    db.query(
        'DELETE FROM Plant WHERE Plant_ID=?',
        [id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.json({ message: 'Plant deleted' });
        }
    );
});

module.exports = router;

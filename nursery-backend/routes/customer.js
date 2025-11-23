const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all customers
router.get('/', (req, res) => {
    db.query('SELECT * FROM Customer', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// Add customer
router.post('/', (req, res) => {
    const { Name, Email, Phone } = req.body;
    db.query(
        'INSERT INTO Customer (Name, Email, Phone) VALUES (?, ?, ?)',
        [Name, Email, Phone],
        (err, results) => {
            if (err) return res.status(500).send(err);
            res.json({ message: 'Customer added', id: results.insertId });
        }
    );
});

// UPDATE customer
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { Name, Email, Phone } = req.body;

    db.query(
        'UPDATE Customer SET Name=?, Email=?, Phone=? WHERE Customer_ID=?',
        [Name, Email, Phone, id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.json({ message: 'Customer updated' });
        }
    );
});

// DELETE customer
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    db.query(
        'DELETE FROM Customer WHERE Customer_ID=?',
        [id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.json({ message: 'Customer deleted' });
        }
    );
});

module.exports = router;

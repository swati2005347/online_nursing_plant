const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all payments
router.get('/', (req, res) => {
    db.query('SELECT * FROM Payment', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// Add payment
router.post('/', (req, res) => {
    const { Order_ID, Amount, Payment_Method } = req.body;

    db.query(
        'INSERT INTO Payment (Order_ID, Amount, Payment_Method) VALUES (?, ?, ?)',
        [Order_ID, Amount, Payment_Method],
        (err) => {
            if (err) return res.status(500).send(err);
            res.json({ message: 'Payment successful' });
        }
    );
});

// UPDATE payment
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { Order_ID, Amount, Payment_Method } = req.body;

    db.query(
        'UPDATE Payment SET Order_ID=?, Amount=?, Payment_Method=? WHERE Payment_ID=?',
        [Order_ID, Amount, Payment_Method, id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.json({ message: 'Payment updated' });
        }
    );
});

// DELETE payment
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    db.query(
        'DELETE FROM Payment WHERE Payment_ID=?',
        [id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.json({ message: 'Payment deleted' });
        }
    );
});

module.exports = router;

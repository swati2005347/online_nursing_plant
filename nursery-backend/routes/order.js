const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all orders
router.get('/', (req, res) => {
    db.query('SELECT * FROM Orders', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// Add order
router.post('/', (req, res) => {
    const { Customer_ID, Plant_ID, Order_Date } = req.body;

    db.query(
        'INSERT INTO Orders (Customer_ID, Plant_ID, Order_Date) VALUES (?, ?, ?)',
        [Customer_ID, Plant_ID, Order_Date],
        (err) => {
            if (err) return res.status(500).send(err);
            res.json({ message: 'Order placed' });
        }
    );
});

// UPDATE order
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { Customer_ID, Plant_ID, Order_Date } = req.body;

    db.query(
        'UPDATE Orders SET Customer_ID=?, Plant_ID=?, Order_Date=? WHERE Order_ID=?',
        [Customer_ID, Plant_ID, Order_Date, id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.json({ message: 'Order updated' });
        }
    );
});

// DELETE order
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    db.query(
        'DELETE FROM Orders WHERE Order_ID=?',
        [id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.json({ message: 'Order deleted' });
        }
    );
});

module.exports = router;

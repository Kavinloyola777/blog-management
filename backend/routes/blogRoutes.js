
const express = require('express');
const router = express.Router();
const db = require('../db');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: 'uploads/',
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

router.get('/', async (req, res) => {
    try {
        const [blogs] = await db.query('SELECT * FROM blogs');
        res.status(200).json(blogs);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to retrieve blogs' });
    }
});

router.post('/', async (req, res) => {
    const { title, description, image, publish_date } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO blogs (title, description, image, publish_date) VALUES (?, ?, ?, ?)',
            [title, description, image, publish_date]
        );
        res.status(201).json({ id: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Error creating blog' });
    }
});

router.put('/:id', async (req, res) => {
    const { title, description, image, publish_date } = req.body;
    try {
        await db.query(
            'UPDATE blogs SET title=?, description=?, image=?, publish_date=? WHERE id=?',
            [title, description, image, publish_date, req.params.id]
        );
        res.json({ message: 'Blog updated' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating blog' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await db.query(
            'DELETE FROM blogs WHERE id=?',
            [req.params.id]
        );
        res.json({ message: 'Blog deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting blog' });
    }
});

router.post('/upload', upload.single('image'), (req, res) => {
    res.json({ image: req.file.filename });
});

module.exports = router;


const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

const BASE_DIR = path.join(__dirname, 'files');

app.get('/file', (req, res) => {
    const fileName = req.query.name;

    if (!fileName) {
        return res.status(400).send("Filename is required");
    }

    const filePath = path.join(BASE_DIR, fileName);

    fs.readFile(filePath, 'utf-8', (err, data) => {
        if (err) {
            return res.status(404).send("File not found in our database");
        }
        res.send(data);
    });
});

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});
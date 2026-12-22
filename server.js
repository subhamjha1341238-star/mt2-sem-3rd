
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

app.get('/', (req, res) => {
    fs.readFile(path.join(__dirname, 'index.html'), 'utf8', (err, data) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Home page loading error');
        }
        res.type('html').send(data);
    });
});

app.get('/about', (req, res) => {
    fs.readFile(path.join(__dirname, 'about.html'), 'utf8', (err, data) => {
        if (err) {
            console.log(err);
            return res.status(500).send('About page loading error');
        }
        res.type('html').send(data);
    });
});

app.get('/contact', (req, res) => {
    fs.readFile(path.join(__dirname, 'contact.html'), 'utf8', (err, data) => {
        if (err) {
            console.log(err);
            return res.status(500).send('Contact page loading error');
        }
        res.type('html').send(data);
    });
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});

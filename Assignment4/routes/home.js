const express = require('express');
const router = express.Router();

const userData = require('./add-user');

router.get('/', (req, res) => {
    const users = userData.users;
    res.render('home', { title: 'Home', users });
});

module.exports = router;
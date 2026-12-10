const express = require('express');
const router = express.Router();

const users = [];

router.post('/add-user', (req, res) => {
    users.push({"name": req.body.name, "email": req.body.email});
    res.redirect('/');
});

router.get('/add-user', (req, res) => {
    res.render('add-user', { title: 'Add User' });
});

module.exports.routes = router;
module.exports.users = users;
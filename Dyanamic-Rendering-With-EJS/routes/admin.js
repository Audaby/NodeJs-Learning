const path = require('path');

const rootDir = require('../util/path');
const express = require('express');

const Router = express.Router();

const products = [];

Router.get('/add-product', (req, res, next) => {
    res.render('add-product', { productCSS: true, pageTitle: "Add Product" });
});

Router.post('/add-product', (req, res, next) => {
    products.push({ 'name': req.body.name });
    res.redirect('/');
})


module.exports.routes = Router;
module.exports.products = products;

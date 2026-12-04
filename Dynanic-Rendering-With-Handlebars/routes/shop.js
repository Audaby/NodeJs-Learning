const path = require('path');

const rootDir = require('../util/path');

const express = require('express');

const Router = express.Router();

const adminData = require('./admin');

Router.get('/',(req,res, next)=>{
    const products = adminData.products;
    res.render('shop', {prods:products, docTitle:"Shopping", hasProducts:products.length});
});

module.exports = Router;
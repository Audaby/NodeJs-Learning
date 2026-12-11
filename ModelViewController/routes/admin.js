const path = require('path');

const express = require('express');

const Router = express.Router();

const productController = require('../controllers/product');

Router.get('/add-product', productController.getAddProduct);

Router.post('/add-product', productController.postAddProduct);

module.exports = Router;

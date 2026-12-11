const path = require('path');

const express = require('express');

const Router = express.Router();

const productController = require('../controllers/product');

Router.get('/', productController.getProducts);

module.exports = Router;
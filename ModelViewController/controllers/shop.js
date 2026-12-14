const Product = require('../models/product');

module.exports.getProducts = (req,res, next)=>{
    Product.fetchAll((products)=>{
        res.render('shop/product-list', {
        prods:products,
        pageTitle:"Products"
    });
})};

module.exports.getIndex=(req, res, next)=>{
    Product.fetchAll((products)=>{
        res.render('shop/index', {
        prods:products,
        pageTitle:"Shop"
        });
    });
};

module.exports.getCart = (req,res,next)=>{
    res.render('shop/cart', {
        pageTitle:"Shopping Cart"
    });
};
module.exports.getOrders = (req,res,next)=>{
    res.render('shop/orders', {
        pageTitle:"Orders"
    });
}
module.exports.getCheckout = (req, res,next)=>{
    res.render('shop/checkout', {
        pageTitle:'Checkout'
    });
};
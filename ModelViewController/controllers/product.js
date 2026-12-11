const Product = require('../models/product');
module.exports.getAddProduct = (req, res, next) => {
    res.render('add-product', { productCSS: true, pageTitle: "Add Product" });
}
module.exports.postAddProduct = (req, res, next) => {
    const product = new Product(req.body.name);
    product.save();
    res.redirect('/');
};

module.exports.getProducts = (req,res, next)=>{
    Product.fetchAll((products)=>{
        res.render('shop', {
        prods:products,
        shopCSS:true,
        pageTitle:"Shop"
    });
})};
const Product = require('../models/product');
module.exports.getAddProduct = (req, res, next) => {
    res.render('admin/add-product', { productCSS: true, pageTitle: "Add Product" });
}
module.exports.postAddProduct = (req, res, next) => {
    const title = req.body.title;
    const description = req.body.description;
    const price = req.body.price;
    const imageUrl = req.body.imageUrl;
    const product = new Product(title, description, price, imageUrl);
    product.save();
    res.redirect('/');
};

module.exports.getProducts = (req, res,next)=>{
    Product.fetchAll((products)=>{
        res.render('admin/products', {
        prods:products,
        pageTitle:"Admin Products"
        
        });
    });
};
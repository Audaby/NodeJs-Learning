exports.get404 = (req, res, next)=>{
    res.render('pagenotfound', {pageTitle: 'Page Not Found'});
}
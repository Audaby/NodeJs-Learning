const express = require('express');
const path = require('path');

const rootDir = require('../util/path');

const Router = express.Router();

Router.get('/users',(req,res,next)=>{
    res.sendFile(path.join(rootDir,'views','users.html'));
})


module.exports = Router;
const express = require('express');

const path = require('path');

const homeRoutes = require('./routes/home');
const usersRoutes = require('./routes/users');

const app = express();

app.use(usersRoutes);
app.use(homeRoutes);

app.use(express.static(path.join(__dirname,'public')));

app.use((req,res,next)=>{
    res.sendFile(path.join(__dirname,'views','404.html'));
});


app.listen(3000);
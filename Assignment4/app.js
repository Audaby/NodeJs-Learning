const path = require('path');
const express = require('express');
const app = express();


const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', './views');

const homeRoutes = require('./routes/home');
const userData= require('./routes/add-user');


app.use('/user', userData.routes);
app.use(homeRoutes);

app.use((req, res) => {
    res.status(404).render('notfound', { title: 'Page Not Found' });
});





app.listen(8000);
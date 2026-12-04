const express = require('express');

const app = express();

/*app.use((req, res, next)=>{
    console.log("Middleware one");
    next();
})
app.use((req, res, next)=>{
    console.log('Middleware two!');
    res.send('<h2>Hello devs! this is the second middleware</h2>');
    next();
})*/

app.use('/',(req, res, next)=>{
    console.log('The main middleware and it allways does run');
    next();

})

app.use('/users',(req, res, next)=>{
    res.send('<ul><li>User1</li><li>User2</li><li>User3</li><li>User4</li></ul>')
})

app.use('/',(req, res, next)=>{
    res.send('Welcome home!');

})


app.listen(5000);
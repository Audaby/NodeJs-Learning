const fs = require("fs");

const requestHandler=(req, res)=>{
    const url = req.url;
    const method = req.method;
    if(url==="/"){
        res.write('<html>');
        res.write('<head><title>Enter a message!</title></head>')
        res.write('<body><form action="/message" method="POST"><input type="text" name="message"><button type="submit">Submit</button></form></body>');
        res.write('</html>');
        return res.end();
    }
    if(url ==="/audace"){
        res.write('<html>');
        res.write('<head><title>Enter a message!</title></head>')
        res.write('<body><h1>Hello audace</h1></body>');
        res.write('</html>');
        return res.end();
    }
    if(url==="/message" && method==="POST"){
        const body = [];
        req.on('data', (chunk)=>{
            console.log(chunk);
            body.push(chunk);
            console.log(chunk);
        });
        return req.on('end',()=>{
            const parsedBody = Buffer.concat(body).toString();
            const message = parsedBody.split("=")[1];
            fs.writeFileSync("message.txt", message);

        });

        fs.writeFile("app.txt", "I was trying to write something",err=>{
        res.statusCode = 302;
        res.setHeader("location","/");
        return res.end();
        } );
        

    }
    //process.exit();
    res.setHeader("Content-Type", "text/html");
    res.write('<html>');
    res.write('<head><title>My first node.js project</title></head>')
    res.write('<body><h4>Hello from burundi</h4></body>');
    res.write('</html>');
    res.end();

};

//module.exports = requestHandler;
module.exports = {
    handler : requestHandler,
    someText : "Some text"
}
// module.exports.handler = requestHandler;
// module.exports.someText = "Some text";

// exports.handler = requestHandler;
// exports.someText = requestHandler;


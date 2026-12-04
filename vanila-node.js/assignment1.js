const http = require('http');

const server = http.createServer((req, res)=>{
    console.log("hello from 5000 server");
    const url = req.url;
    const method = req.method;

    if(url==="/"){
        res.write("<html>");
        res.write('<body><h2>Hello welcome to my home page</h2></body>');
        res.write('<form action="/create-user" method = "post">');
        res.write('<input type="text" placeholder=Username name="user"><button type = "submit">Create User</button>');
        res.write('</form>');
        res.write("<html>");
        return res.end();
    }
    if(url==="/users"){
        res.write("<html>");
        res.write('<body>');
        res.write('<ul><li>User1</li><li>User2</li><li>User3</li><li>User4</li><li>User5</li></ul>')
        res.write('</body>');
        res.write("<html>");
        return res.end();
    }
    if(url==='/create-user'){
        const body =[];

        req.on('data', (chunk)=>{
            body.push(chunk);
        });
        return req.on('end',()=>{
            const parsedBody = Buffer.concat(body).toString();
            const user = parsedBody.split('=')[1];
            console.log('Newly added user is: ',user);
            return res.end();

        });
    }

});
server.listen(5000);
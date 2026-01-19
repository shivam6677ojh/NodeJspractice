// const http = require('http');

// const server = http.createServer((req, res) => {
//     console.log('URL', req.url);
//     console.log('Methods', req.method);
//     console.log('Headers', req.headers);
//     res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
//     res.end('Yes, server is ready');
// });

// server.listen(3400, () => {
//     console.log('Server is running at http://localhost:3400');
// });


const http = require('http');
const fs = require('fs');


const server = http.createServer((req, res) => {
    // console.log(req);
    // console.log(req.url);
    
    if(req.url === '/'){
        res.setHeader('Content-Type', 'text/html');
        res.write('<h1>welcome to home page</h1>')
        res.write(`
            <form action="/submit" method="POST">
            
                <input type="text" name="username" placeholder="enter username" />
                <input type="email" name="email" placeholder="enter email" />
                <button type="submit">submit</button>
                </form>  `)
        res.end()
        
        // return
    }else if(res.url === '/submit' && req.method === 'POST'){
        fs.writeFileSync('data.txt', 'username=shivam')
        res.statusCode = 302;
        res.setHeader('Location', '/');
        res.end();
        return
    }
    
    if(req.url === '/b'){
        res.setHeader('Content-Type', 'text/html');
        res.write('<h1>welcome to b page</h1>')
        res.end() // after res.end() no code will be executed and we have to return 
        return 
    }
    res.end('Hello from node server');
    // res.write('<body><H1>like.boss</H1></body>')
    // res.end()
    // if (req.url === '/' && req.method === 'GET') {
    //     res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    //     res.end('Welcome to the Home Page');
    // } else if (req.url === '/about' && req.method === 'GET') {
    //     res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    //     res.end('This is the About Page');
    // }
    // else if (req.url === '/contact' && req.method === 'GET') {
    //     try {
    //         // res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    //         // res.end('This is the Contact Page');
    //         res.statusCode = 200;
    //         res.setHeader('Content-Type', 'application/json');
    //         const contactInfo = {
    //             email: 'shivam@examp.com',
    //             phone: '123-456-7890'
    //         };
    //         res.end(JSON.stringify(contactInfo));
    //     } catch (error) {
    //         res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
    //         res.end('Internal Server Error');
    //     }
    // }
    // else {
    //     res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    //     res.end('404 Not Found');
    // }
});

server.listen(3400, () => {
    console.log('Server is running at http://localhost:3400');
});

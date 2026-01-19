const http = require('http');

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");

    res.write(`
        <html>
        <head>
            <style>
                body {
                    margin: 0;
                    font-family: Arial, sans-serif;
                }
                .header {
                    background: #ffffff;
                    padding: 15px 20px;
                    display: flex;
                    gap: 20px;
                    border-bottom: 1px solid #e5e5e5;
                }
                .btn {
                    padding: 8px 16px;
                    border: none;
                    background: #f2f2f2;
                    cursor: pointer;
                    border-radius: 4px;
                    font-size: 16px;
                    transition: 0.2s ease;
                }
                .btn:hover {
                    background: #ddd;
                }
            </style>
        </head>

        <body>
            <div class="header">
            <a href="/home">
                <button class="btn">Home</button>
            </a>
            <a href="/men">
                <button class="btn">Men</button>
            </a>
            <a href="/women">
                <button class="btn">Women</button>
            </a>
            <a href="/bye">
                <button class="btn">bye</button>
            </a>
                
            </div>

            <p style="padding: 20px;">Hi, I am a page!</p>
        </body>
        </html>
    `);

    if (req.url === '/home') {
        res.write('Welcome to Home page');
    } else if (req.url === '/men') {
        res.write('Welcome to men page');
    } else if(req.url === '/women'){
        res.write('Welcome to women page');
    }

    res.end();


});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});

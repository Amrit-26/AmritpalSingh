const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(
      "<h1>Welcome Amritpal Singh!!!!!! <br> I am a Node.js developer <br> I am learning Node.js and Express.js </h1>",
    );
  } else if (req.url === "/about" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(
      "<h1>About Me <br> I am Amritpal Singh <br> I enjoy learning Node.js and Express.js <br> I am building my backend skills step by step.</h1>",
    );
  } else {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end("<h1>404 - Page Not Found</h1>");
  }
});

server.listen(3000, () => {
  console.log("Node.js server running at http://localhost:3000");
}); 

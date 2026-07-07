import http from "http";

const PORT = 5000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from pure Node.js server!");
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});



///////////

const http = require("http");

const data = {
  name: "Raunak",
  role: "Developer",
};

const server = http.createServer((req, res) => {
  res.writeHead(200, {"Content-Type": "application/json"});
  res.end(JSON.stringify(data));
});

server.listen(3000);

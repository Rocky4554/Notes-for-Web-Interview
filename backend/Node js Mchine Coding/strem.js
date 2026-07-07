const fs = require("fs");
const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });

  const readStream = fs.createReadStream("data.txt", "utf-8");

  readStream.on("data", (chunk) => {
    console.log("Chunk Received:", chunk);
    res.write(chunk);
  });

  readStream.on("end", () => {
    console.log("Reading Completed");
    res.end();
  });

  readStream.on("error", () => {
    res.end("Error reading file");
  });
});

server.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});


//

import fs from "fs";

const writeStream = fs.createWriteStream("output.txt");

writeStream.write("Hello, this is written using a stream!\n");
writeStream.end();

writeStream.on("finish", () => {
  console.log("✔️ Write complete!");
});

//Pipe-Pipe connects a readable stream → writable stream
//Perfect for copying files without loading into RAM 🔥

import fs from "fs";

fs.createReadStream("bigfile.txt")
  .pipe(fs.createWriteStream("copy.txt"))
  .on("finish", () => console.log("✔️ File copied successfully!"));


import fs from "fs";

fs.writeFile("message.txt", "Hello from Node.js!", "utf-8", (err) => {
  if (err) {
    console.log("Error writing file:", err);
  } else {
    console.log("File written successfully!");
  }
});


//////

fs.appendFile("message.txt", "\nThis line is appended!", (err) => {
  if (err) throw err;
  console.log("Content added!");
});

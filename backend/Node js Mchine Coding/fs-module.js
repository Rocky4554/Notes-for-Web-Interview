import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
//importmetaurl = import.meta.url gives URL of current file
//fileURLToPath(...) converts it into a valid OS file path:
const __dirname = path.dirname(__filename);

// Load an HTML file from same folder
const indexPath = path.join(__dirname, "index.html");

fs.readFile(indexPath, "utf-8", (err, data) => {
    //Usually we pass "utf-8" to read it as string as by egault it reads as buffer
  if (err) throw err;
  console.log(data);
});

//// Understanding fs.resolve()
// it returns absolutre path
console.log(path.resolve("/folder", "file.txt"));//"/Users/raunak/project/folder/file.txt"


//An absolute path is the complete path from the root of the file system to a specific file or folder.



import fs from "fs";
import path from "path";

const filePath = path.resolve("data.json");

fs.readFile(filePath, "utf-8", (err, data) => {
  if (err) throw err;
  console.log(data);
});

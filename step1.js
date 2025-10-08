//Terminal: $npm init -y //npm install axios
// step1.js  Run in terminal:$node step1.js one.txt //This is file one.
const fs = require("fs");

function cat(path) {
  fs.readFile(path, "utf8", (err, data) => {
    if (err) {
      console.error(`Error reading ${path}:\n  ${err}`);
      process.exit(1);
    }
    console.log(data);
  });
}

// get command line argument
const path = process.argv[2];

if (!path) {
  console.error("Usage: node step1.js <file-path>");
  process.exit(1);
}

cat(path);

// step2.js Run in terminal:$node step2.js one.txt //This is file one.
// Run in terminal: node step2.js http://google.com //<!doctype html><html ...
const fs = require("fs");
const axios = require("axios");

function cat(path) {
  fs.readFile(path, "utf8", (err, data) => {
    if (err) {
      console.error(`Error reading ${path}:\n  ${err}`);
      process.exit(1);
    }
    console.log(data);
  });
}

async function webCat(url) {
  try {
    const resp = await axios.get(url);
    console.log(resp.data);
  } catch (err) {
    console.error(`Error fetching ${url}:\n  ${err}`);
    process.exit(1);
  }
}

const path = process.argv[2];

if (!path) {
  console.error("Usage: node step2.js <file-path-or-url>");
  process.exit(1);
}

if (path.startsWith("http://") || path.startsWith("https://")) {
  webCat(path);
} else {
  cat(path);
}

// step3-final.js
// In terminal:$node step3.js one.txt //This is file one.
// $node step3.js http://google.com //<!doctype html><html ...
// $ node step3.js --out new.txt one.txt
// $ node step3.js --out new.txt http://google.com

const fs = require("fs");
const axios = require("axios");

// Helper: handles output (console or file)
function handleOutput(text, out) {
  if (out) {
    fs.writeFile(out, text, "utf8", (err) => {
      if (err) {
        console.error(`Couldn't write ${out}:\n  ${err}`);
        process.exit(1);
      }
    });
  } else {
    console.log(text);
  }
}

// Helper: read from local file
function cat(path, out) {
  fs.readFile(path, "utf8", (err, data) => {
    if (err) {
      console.error(`Error reading ${path}:\n  ${err}`);
      process.exit(1);
    }
    handleOutput(data, out);
  });
}

// Helper: read from URL
async function webCat(url, out) {
  try {
    const resp = await axios.get(url);
    handleOutput(resp.data, out);
  } catch (err) {
    console.error(`Error fetching ${url}:\n  ${err}`);
    process.exit(1);
  }
}

// MAIN: argument handling
let out = null;
let inputs;

if (process.argv[2] === "--out") {
  out = process.argv[3];
  inputs = process.argv.slice(4);
} else {
  inputs = process.argv.slice(2);
}

if (inputs.length === 0) {
  console.error("Usage: node step3-final.js [--out output.txt] <file-or-url> [...]");
  process.exit(1);
}

// Process each input (can be file or URL)
for (let input of inputs) {
  if (input.startsWith("http://") || input.startsWith("https://")) {
    webCat(input, out);
  } else {
    cat(input, out);
  }
}

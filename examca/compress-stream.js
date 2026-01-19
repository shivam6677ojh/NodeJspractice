const fs = require("fs");
const zlib = require("zlib");
const inputFile = "input.txt";
const outputFile = "input.txt.gz";

console.log("Stream based compression started");

const gzip = zlib.createGzip();
const readStream = fs.createReadStream(inputFile);
const writeStream = fs.createWriteStream(outputFile);

readStream
    .pipe(gzip)
    .pipe(writeStream)
    .on("finish", () => {

    });

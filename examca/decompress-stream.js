const fs = require("fs");
const zlib = require("zlib");
const inputFile = "input.txt.gz";
const outputFile = "output.txt";
console.log("Stream based Decompression started");

const gunzip = zlib.createGunzip();
const readStream = fs.createReadStream(inputFile);
const writeStream = fs.createWriteStream(outputFile);

readStream
    .pipe(gunzip)
    .pipe(writeStream)
    .on("finish", () => {
        
    });

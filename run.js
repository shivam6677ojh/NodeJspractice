// const { error } = require('console');
const fs = require('fs');

let a = 10;
let b = 10;

const data = `Sum: ${a+b}`;

fs.writeFileSync('output.txt', data, (error) => {
    if(error){
        throw error;
    }
    console.log("Data written successfully");
})
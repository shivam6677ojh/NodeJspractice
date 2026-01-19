// var fs = require('fs');
// console.log("Program Started");

// var data = fs.readFileSync("example.txt");

// console.log(data.toString());

// console.log("Program Ended.....");
var fs = require('fs');

console.log("Program Started");

// First async operation
fs.readFile("example.txt", function(err, data) {
    if (err) {
        console.log(err);
    } else {
        console.log("First read:", data.toString());

        // Second async operation nested inside the first
        fs.readFile("example2.txt", function(err, data2) {
            if (err) {
                console.log(err);
            } else {
                console.log("Second read:", data2.toString());

                // Third async operation nested inside the second
                fs.readFile("example3.txt", function(err, data3) {
                    if (err) {
                        console.log(err);
                    } else {
                        console.log("Third read:", data3.toString());

                        // More nesting to make it really "callback hell"
                        fs.readFile("example3.txt", function(err, data4) {
                            if (err) {
                                console.log(err);
                            } else {
                                console.log("Fourth read:", data4.toString());
                            }
                        });
                    }
                });
            }
        });
    }
});

// const fs = require('fs').promises;

// fs.readFile("example.txt", "utf-8")
//     .then(data => {
//         console.log("First file:", data);
//         return fs.readFile("example2.txt", "utf-8");
//     })
//     .then(data2 => {
//         console.log("Second file:", data2);
//         return fs.readFile("example3.txt", "utf-8");
//     })
//     .then(data3 => {
//         console.log("Third file:", data3);
//     })
//     .catch(err => {
//         console.log("Error:", err);
//     });



// async await
// const fs = require('fs').promises

// async function readFiles() {
    
//     try {
//         const data1 =  await fs.readFile("example.txt", "utf-8");
//         console.log("File 1 " , data1);
//         const data2 = await  fs.readFile("example2.txt" , "utf-8");
//         console.log("File 1 " , data2);
//         const data3 = await  fs.readFile("example3.txt" , "utf-8");
//         console.log("File 1 " , data3);
//     } catch (error) {
//         console.log(error);
//     }
// }

// console.log("Program Started");
// readFiles();
// console.log("Program Ended");
// const fs = require("fs/promises");

// async function ReadFile() {
//   try {
//     const data = await fs.readFile("input.txt", "utf-8");
//     console.log("File Data:", data);

//     await fs.writeFile("output.txt", "Hi am output.txt");
//     console.log("File Written Successfully");
//   } catch (err) {
//     console.log(err);
//   }
// }

// ReadFile();


const fs = require("fs");

fs.readFile("input.txt", "utf-8", (err, data) => {
    if (err) return console.log(err);
    console.log("File Data:", data);
    fs.writeFile("output.txt", "Hi am output.txt", err => {
        if (err) return console.log(err);
        console.log("File Written Successfully");
    });
});

import fs from "fs";

console.log("Start reading files...");

// Read example.txt
fs.readFile("example.txt", "utf-8", (err, data) => {
    if (err) {
        console.error("Error reading first file:", err);
        return;
    }
    console.log("First file content:", data);

    // After reading, append to example1.txt
    fs.appendFile("example1.txt", "\nAppended content.", (err) => {
        if (err) {
            console.error("Error appending to file:", err);
            return;
        }
        console.log("Content appended successfully.");

        // Now read the updated example1.txt
        fs.readFile("example1.txt", "utf-8", (err, updatedData) => {
            if (err) {
                console.error("Error reading updated file:", err);
                return;
            }
            console.log("Updated content in example1.txt:\n", updatedData);
        });
    });
});

console.log("Ended..");

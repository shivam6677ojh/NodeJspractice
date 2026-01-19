import fs from 'fs';

const data = {
    name: "John Doe",
    age: 30,
    city: "New York"
};

const jsonString = JSON.stringify(data, null, 2);

fs.writeFile('data.json', jsonString, (err) => {
    if (err) {
        console.error('Error writing file:', err);
    } else {
        console.log('File has been written successfully.');
    }
});
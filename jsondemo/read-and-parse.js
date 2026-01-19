import fs from 'fs';

fs.readFile('data.json', 'utf-8', (err) => {
    if(err){
        console.log("Error reading file:", err);
    }
    else{
        try {
            const obj = JSON.parse(data);
            console.log("Parsed JSON object:", obj);
    
            console.log("Name: ", obj.name);
            console.log("age: ", obj.age);
            console.log("City: ", obj.city);
        } catch (error) {
            console.log("Error parsing JSON:", error);
        }

    }
});
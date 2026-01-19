// const { json } = require('body-parser')

// const fs = require('fs').promises

// function readJson() {
//     return fs.readFile('data.json', 'utf-8')
//         .then(data => {
//             const datad = JSON.parse(data);
//             console.log(datad);
//             return datad;
//         })
// }


// function writeJson(updatejson) {

//     return fs.writeFile('output.json', JSON.stringify(updatejson, 1, null))
//         .then(() => {
//             console.log('JSON Written successfully');
//         });
// }

// readJson()
//     .then(data => {
//         data.age = 26;
//         return writeJson(data)
//     })
//     .catch(err => console.log(err));

// using asyncs and await/



const fs = require('fs').promises;

async function readJson() {
    try {
        console.log("read and write started");
        const data = await fs.readFile('data.json', 'utf-8');
        const store = JSON.parse(data);
        console.log(store);

        store.age = "23"

        const updatedata =  await fs.writeFile('output.json', JSON.stringify(store, 2, null));
        console.log(updatedata);
    } catch (error) {
        console.log(error)
    }
}

readJson();
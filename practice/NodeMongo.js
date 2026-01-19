const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017"
const client = new MongoClient(url);
const dbName = "MyHub"


async function Doder() {
    await client.connect();
    console.log("MongoDB Connected SuccessFull");

    const db = client.db(dbName);
    const collections = db.collection("Teacher");

    // CRUD operations;

    await collections.insertOne({name: "Saurabh", sal: 145600});

    await collections.insertMany([
        {name: "Vaibhav", sal: 45000},
        {name: "shivam", sal: 60000},
        {name: "shubham", sal: 80000}
    ])

    const data = await collections.find().toArray();

    console.log("All data", data);


    await collections.updateMany(
        {sal: {$lt : 50000}},
        {$set : {sal: 1000000}}
    )


    const del = await collections.deleteOne({name: "shubham"});
    console.log("Deleted data", del);


    client.close();

}

Doder();
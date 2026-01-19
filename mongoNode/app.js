const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

async function run() {
    await client.connect();
    const db = client.db("collegeDB");
    const students = db.collection("students");

    // CREATE
    await students.insertOne({ name: "Rahul", age: 22 });

    // READ

    const data = await students.find().toArray();
    console.log(data);

    // UPDATE
    await students.updateOne(
        { name: "Rahul" },
        { $set: { age: 23 } }
    );

    // DELETE
    await students.deleteOne({ name: "Rahul" });

    // DROP COLLECTIONS
    await students.drop();
    // await db.dropDatabase();
    await client.close();
}

run();

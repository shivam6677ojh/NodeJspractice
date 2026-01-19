const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);
const dbName = "MySet"; 

async function Operations() {
    try {
        await client.connect();
        console.log("MongoDB is connected");

        const db = client.db(dbName);
        const collection = db.collection("Teacher");

        // 1️⃣ CREATE
        await collection.insertOne({ name: "shivam", sal: 134200 });
        await collection.insertOne({ name: "shivam1", sal: 134100 });
        await collection.insertOne({ name: "shivam2", sal: 134000 });

        console.log("Data Inserted");

        // 2️⃣ READ (ALL)
        const data = await collection.find({}).toArray();
        console.log("All Data:", data);

        // 3️⃣ READ (SPECIFIC)
        const dataspec = await collection.findOne({ sal: 134000 });
        console.log("Specific Data:", dataspec);

        // 4️⃣ UPDATE
        const updateResult = await collection.updateMany(
            { sal: { $lt: 134100 } },
            { $set: { name: "HELLO" } }
        );
        console.log("Updated Count:", updateResult.modifiedCount);

        // 5️⃣ DELETE
        const deleteResult = await collection.deleteOne({ name: "HELLO" });
        console.log("Deleted Count:", deleteResult.deletedCount);

    } catch (error) {
        console.error(error);
    } finally {
        await client.close();
        console.log("MongoDB connection closed");
    }
}

Operations();




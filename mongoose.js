const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/collegeDB')
.then(() => {
    console.log('Connected to MongoDB with Mongoose');
}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});


const CollgeSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});


const Student = mongoose.model("student", CollgeSchema)

async function run(){

    await Student.create({
        name: "Aws",
        age: 32,
        course: "NodeJS"
    })

    await Student.create({
        name: "Azure",
        age: 29,
        course: "DevOps"
    })

    await Student.create([
        { name: "GCP", age: 30, course: "Cloud" },
        { name: "Docker", age: 28, course: "Containers" }
    ])

    await Student.updateOne(
        { name: "Aws" },
        { $set: { age: 33 } }
    );
    await Student.deleteOne({ name: "Azure" });

    const data = await Student.find();
    console.log(data);

    mongoose.connection.close();

}

run();
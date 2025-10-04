const mongoose = require("mongoose");

const connectDb = async () => {
    try {
        await mongoose.connect("mongodb+srv://ranvijaycodess:ranvijay123@learnmongo.5xxlvec.mongodb.net/?retryWrites=true&w=majority&appName=learnMongo", {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("Mongo Connected...");
    }catch (err) {
        console.error("Mongo Connection failed ", err.message);
        process.exit(1);
    }
}

module.exports = connectDb;
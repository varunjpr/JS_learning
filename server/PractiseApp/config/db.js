const mongoose = require("mongoose");
const uri =
  "mongodb+srv://blackpanthermarvel07:IU2g8XoVHRASe7oc@cluster0.otikudk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const ConnectDB = async () => {
  try {
    await mongoose.connect(uri);
    console.log("Mongo DB Connected");
  } catch (error) {
    console.log("MongoDB Connection error");
    process.exit(1);
  }
};

module.exports = ConnectDB;

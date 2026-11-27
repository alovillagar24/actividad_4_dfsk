const mongoose = require("mongoose");

const connectDB = async (uri = process.env.MONGODB_URI) => {
  if (!uri) {
    throw new Error("La variable de entorno MONGODB_URI no está definida");
  }

  if (mongoose.connection.readyState >= 1) {
    return mongoose.connection;
  }

  await mongoose.connect(uri);
  return mongoose.connection;
};

module.exports = connectDB;
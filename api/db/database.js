const mongoose = require("mongoose");

let instance = null;

class Database {
  constructor() {
    if (!instance) {
      this.mongoConnection = null;
      instance = this;
    }

    return instance;
  }

  async connect(options) {
    if (this.mongoConnection) {
      return this.mongoConnection;
    }

    try {
      const db = await mongoose.connect(options.CONNECTION_STRING, {
      });

      this.mongoConnection = db;
      console.log("MongoDB connected");

      return db;
    } catch (error) {
      console.error("MongoDB connection error:", error);
      process.exit(1);
    }
  }
}

module.exports = new Database();

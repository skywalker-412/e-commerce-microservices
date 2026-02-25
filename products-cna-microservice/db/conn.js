const { MongoClient } = require('mongodb');
// MongoDB connection string and database name from environment variables
// Example usage:
//   MONGO_URI="mongodb://mongodb:27017/productsdb"
//   DATABASE="productsdb"
const connectionString = process.env.MONGO_URI || "mongodb://mongodb:27017/productsdb";
console.log('MongoDB connection string:', connectionString);
const database = process.env.DATABASE || "productsdb";
const client = new MongoClient(connectionString, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

let dbConnection;

module.exports = {
  connectToServer: function (callback) {
    client.connect(function (err, db) {
      if (err || !db) {
        return callback(err);
      }

      dbConnection = db.db(database);
      console.log('Successfully connected to MongoDB.');

      return callback();
    });
  },

  getDb: function () {
    return dbConnection;
  },
};

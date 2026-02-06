const mongoose = require('mongoose');

async function ConnectDB(uri) {
  const connStr = uri || process.env.MONGO_CONNECTION;
  try {
    await mongoose.connect(connStr, { });
    console.log('mongoDB connected');
  } catch (e) {
    console.error(' MongoDB connection failed:', e.message);
    if (!uri) process.exit(1);
    throw e;
  }
}

async function DisconnectDB() {
  try {
    await mongoose.connection.close();
  } catch (e) {
    console.error('Error closing mongoose connection', e.message);
  }
}

module.exports = { ConnectDB, DisconnectDB };
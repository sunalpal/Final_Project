const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

// Sabse pehle - in-memory MongoDB start karo
beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  
  await mongoose.connect(mongoUri);
  console.log('✅ MongoDB Memory Server connected');
});

// Har test ke baad - data clean karo
afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
});

// Sabse last mein - connection close karo
afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
  console.log('✅ MongoDB Memory Server stopped');
});
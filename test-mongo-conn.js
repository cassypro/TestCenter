require('dotenv').config();
const mongoose = require('mongoose');

const uri = process.env.MONGODB_URI || process.env.mongodb || process.env.MONGO_URI;
if (!uri) {
  console.error('No MONGODB_URI found in environment or .env');
  process.exit(2);
}

const safeUri = uri.replace(/:(.+)@/, ':*****@');
console.log('Attempting to connect to MongoDB URI:', safeUri);

function connectUri(connectionString) {
  return mongoose.connect(connectionString, { useNewUrlParser: true, useUnifiedTopology: true, serverSelectionTimeoutMS: 10000 });
}

connectUri(uri)
  .then(() => {
    console.log('✅ MongoDB Connected (test script)');
    return mongoose.connection.close();
  })
  .catch(async err => {
    console.error('❌ MongoDB Connection Error (test script):', err.message || err);

    if (uri.startsWith('mongodb+srv://')) {
      const fallbackUri = 'mongodb://tusharingle5555_db_user:tG6yTDf6GSKDJWQi@ac-57g9hry-shard-00-00.7jcq3js.mongodb.net:27017,ac-57g9hry-shard-00-01.7jcq3js.mongodb.net:27017,ac-57g9hry-shard-00-02.7jcq3js.mongodb.net:27017/test1?tls=true&replicaSet=atlas-we47y9-shard-0&authSource=admin&retryWrites=true&w=majority&appName=test1';
      console.log('Attempting fallback direct URI:', fallbackUri.replace(/:(.+)@/, ':*****@'));

      try {
        await connectUri(fallbackUri);
        console.log('✅ MongoDB Connected using direct seed list URI');
        await mongoose.connection.close();
        process.exit(0);
      } catch (fallbackErr) {
        console.error('❌ Fallback direct connection failed:', fallbackErr.message || fallbackErr);
        process.exit(1);
      }
    }

    process.exit(1);
  });

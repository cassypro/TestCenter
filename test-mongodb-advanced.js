require('dotenv').config();
const mongoose = require('mongoose');

console.log('🔍 Advanced MongoDB Connection Test\n');
console.log('Connection String:', process.env.MONGODB_URI);
console.log('\n⏳ Attempting connection (60 second timeout)...\n');

const connectionOptions = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 60000, // 60 second timeout
  connectTimeoutMS: 60000,
  socketTimeoutMS: 60000,
  retryWrites: true,
};

mongoose.connect(process.env.MONGODB_URI, connectionOptions)
.then(() => {
  console.log('✅ MONGODB CONNECTED SUCCESSFULLY!');
  console.log('✅ Connection Status: ACTIVE');
  console.log('✅ Ready for deployment!\n');
  
  // Print connection info
  console.log('📊 Connection Details:');
  console.log('- Status:', mongoose.connection.readyState === 1 ? 'Connected' : 'Not Connected');
  console.log('- Host:', mongoose.connection.host);
  console.log('- Database:', mongoose.connection.name);
  console.log('- Collections:', Object.keys(mongoose.connection.collections).length);
  
  process.exit(0);
})
.catch(err => {
  console.log('❌ MONGODB CONNECTION FAILED');
  console.log('Error Type:', err.name);
  console.log('Error Code:', err.code);
  console.log('Error Message:', err.message);
  
  console.log('\n🔧 TROUBLESHOOTING:');
  
  if (err.message.includes('ECONNREFUSED')) {
    console.log('Issue: DNS/Network Connection Refused');
    console.log('Solutions:');
    console.log('1. Wait 5-10 more minutes for MongoDB Atlas DNS to propagate');
    console.log('2. Verify IP whitelist in MongoDB Atlas');
    console.log('3. Check internet connection');
    console.log('4. Try different DNS: 8.8.8.8 or 1.1.1.1');
  } else if (err.message.includes('authentication failed')) {
    console.log('Issue: Password or Username wrong');
    console.log('Check: Username and Password in .env file');
  } else if (err.message.includes('timeout')) {
    console.log('Issue: Connection timeout');
    console.log('Solutions:');
    console.log('1. Check internet connection');
    console.log('2. MongoDB cluster might be paused');
    console.log('3. Wait and try again');
  }
  
  console.log('\n💡 Quick Fixes:');
  console.log('1. Wait 10 minutes for DNS propagation');
  console.log('2. Restart your computer');
  console.log('3. Change DNS to Google DNS: 8.8.8.8');
  console.log('4. Verify cluster is "Active" (not paused)');
  console.log('\nRetrying in 30 seconds...\n');
  
  setTimeout(() => {
    console.log('🔄 Retrying MongoDB connection...\n');
    mongoose.connect(process.env.MONGODB_URI, connectionOptions)
    .then(() => {
      console.log('✅ SECOND ATTEMPT: MONGODB CONNECTED!');
      process.exit(0);
    })
    .catch(err2 => {
      console.log('❌ SECOND ATTEMPT FAILED');
      console.log('Error:', err2.message);
      process.exit(1);
    });
  }, 30000);
});

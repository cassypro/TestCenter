require('dotenv').config();
const mongoose = require('mongoose');

console.log('🔍 Testing MongoDB Connection...\n');
console.log('Connection String:', process.env.MONGODB_URI);
console.log('\n⏳ Connecting...\n');

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ MONGODB CONNECTED SUCCESSFULLY!');
  console.log('✅ Connection Status: ACTIVE');
  console.log('✅ Ready for deployment!\n');
  process.exit(0);
})
.catch(err => {
  console.log('❌ MONGODB CONNECTION FAILED');
  console.log('Error Type:', err.name);
  console.log('Error Message:', err.message);
  console.log('\n⚠️ FIXES TO TRY:');
  console.log('1. Go to MongoDB Atlas Dashboard');
  console.log('2. Click: Network Access → IP Whitelist');
  console.log('3. Click: Add IP Address');
  console.log('4. Select: Allow access from anywhere (0.0.0.0/0)');
  console.log('5. OR: Add your current IP manually');
  console.log('6. Save changes');
  console.log('7. Try connecting again (wait 1-2 minutes)\n');
  console.log('OR');
  console.log('1. Go to: Database Access → Users');
  console.log('2. Find: tusharingle5555_db_user');
  console.log('3. Click: Edit → Change Password');
  console.log('4. Set password to: Tushar@9356');
  console.log('5. Save and try again\n');
  process.exit(1);
});

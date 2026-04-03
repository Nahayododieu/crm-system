const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Clear all users
    const result = await mongoose.connection.db.collection('users').deleteMany({});
    console.log(`Deleted ${result.deletedCount} users`);
    
    // Clear all leads
    const leadsResult = await mongoose.connection.db.collection('leads').deleteMany({});
    console.log(`Deleted ${leadsResult.deletedCount} leads`);
    
    console.log('Database cleared!');
    process.exit();
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit();
  });
// server ko start karne ke liye ye file hai
const app = require('./src/app');


const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);  // DNS servers ko set karna zaruri hai taki hum MongoDB Atlas ke cluster se connect kar sakein

const connectDB = require('./src/db/db.js');

connectDB()

app.listen(3000, () => { 
    console.log("server is running....");
})
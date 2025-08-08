const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ Connect to MongoDB
mongoose.connect('mongodb+srv://varunilayaraj:5h4d0wm4n@cluster0.kvhrbdf.mongodb.net/labapi?retryWrites=true&w=majority&appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log("MongoDB Atlas connected");
}).catch(err => {
  console.error("MongoDB connection error:", err);
});

// ✅ Routes
const itemRoutes = require('./routes/itemRouters');
app.use('/api/items', itemRoutes);

// ✅ Start server
app.listen(5000, () => {
  console.log("Server is running on port 5000");
});

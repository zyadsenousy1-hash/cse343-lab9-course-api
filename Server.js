const express = require('express');
const mongoose = require('mongoose');
const courseRouter = require('./routes/courseRouter');

const app = express();
app.use(express.json());

const uri = 'mongodb+srv://zyadsenousy1_db_user:qRwdplTqEptj9kdB@cluster0.ozbebzm.mongodb.net/?appName=Cluster0';

const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log('Successful Connection to MongoDB');
  } catch (error) {
    console.log(error);
  }
};

databaseConnect();

app.use('/courses', courseRouter);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
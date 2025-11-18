// config/db.js
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('nim_nod_db', 'root', 'Admr130305', { // ganti 'root' kalau pakai user lain
  host: 'localhost',
  dialect: 'mysql',
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('MySQL connected');
  } catch (error) {
    console.error('MySQL connection error:', error);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };

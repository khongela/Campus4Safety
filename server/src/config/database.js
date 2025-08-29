const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'campus-for-safety.mysql.database.azure.com',
    user: 'campus4safety@campus-for-safety', 
    password: 'adaptit2025!',
    database: 'yourDatabaseName',
    port: 3306,
    ssl: { rejectUnauthorized: false } 
});


connection.connect((err) => {
    if (err) {
        console.error('Connection error:', err.stack);
    } else {
        console.log('MySQL database connected successfully.');
    }
});

/* 
// Environment variables approach
require('dotenv').config();

const connection = mysql.createConnection({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    port: process.env.MYSQL_PORT || 3306,
    ssl: process.env.MYSQL_SSL === 'true' ? { rejectUnauthorized: false } : false
});

connection.connect((err) => {
    if (err) {
        console.error('Connection error:', err.stack);
    } else {
        console.log('MySQL database connected successfully.');
    }
});
*/

module.exports = connection;

const { Sequelize } = require('sequelize');


const sequelize = new Sequelize('testdb', 'root', 'root123', {
    host: 'localhost',
    dialect: 'mysql'
});

(async () => {
    try {
        await sequelize.authenticate();
        console.log('connection to the database has been created');
    } catch (error) {
        console.log(error);
    }
})();

module.exports = sequelize;
// const mysql = require('mysql2');

// const pool = mysql.createPool({
//     host: 'localhost',
//     user: 'root',
//     password: 'root123',
//     database: 'testdb',
//     waitForConnections: true,
//     connectionLimit: 10
// });

// const creationQuery = `CREATE TABLE IF NOT EXISTS Students (
//     id INT AUTO_INCREMENT PRIMARY KEY,
//     name VARCHAR(255),
//     email VARCHAR(255) UNIQUE,
//     age INT
// )`;

// pool.execute(creationQuery, (err) => {
//     if (err) {
//         console.log(err.message);
//         return;
//     }
//     console.log('Students table is ready');
// });

// module.exports = pool;



const express = require('express');
const mysql = require('mysql2');

const app = express();

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root123',
    database: 'testdb'
});

connection.connect((err) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log('connection has been created');

    const usersQuery = `CREATE TABLE IF NOT EXISTS Users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255),
        email VARCHAR(255)
    )`;

    connection.execute(usersQuery, (err) => {
        if (err) {
            console.log(err);
            return;
        }
        console.log('Users table is created');

        const busesQuery = `CREATE TABLE IF NOT EXISTS Buses (
            id INT AUTO_INCREMENT PRIMARY KEY,
            busNumber VARCHAR(255),
            totalSeats INT,
            availableSeats INT
        )`;

        connection.execute(busesQuery, (err) => {
            if (err) {
                console.log(err);
                return;
            }
            console.log('Buses table is created');

            const bookingsQuery = `CREATE TABLE IF NOT EXISTS Bookings (
                id INT AUTO_INCREMENT PRIMARY KEY,
                seatNumber INT
            )`;

            connection.execute(bookingsQuery, (err) => {
                if (err) {
                    console.log(err);
                    return;
                }
                console.log('Bookings table is created');

                const paymentsQuery = `CREATE TABLE IF NOT EXISTS Payments (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    amountPaid DECIMAL(10, 2),
                    paymentStatus VARCHAR(255)
                )`;

                connection.execute(paymentsQuery, (err) => {
                    if (err) {
                        console.log(err);
                        return;
                    }

                    console.log('Payments table is created');
                    console.log('All tables are created successfully');

                    connection.end();
                });
            });
        });
    });
});

app.get('/', (req, res) => {
    res.send('Hello world');
});

app.listen(3000, () => {
    console.log('server is running');
});

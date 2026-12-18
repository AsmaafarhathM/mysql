USE testdb;

-- Insert sample Users
INSERT INTO Users (name, email) VALUES
('Alice Johnson', 'alice@example.com'),
('Bob Smith', 'bob@example.com'),
('Charlie Brown', 'charlie@example.com');

-- Insert sample Buses
INSERT INTO Buses (busNumber, totalSeats, availableSeats) VALUES
('BUS-101', 40, 25),
('BUS-102', 30, 8),
('BUS-103', 50, 15);

-- Insert sample Bookings
INSERT INTO Bookings (seatNumber) VALUES
(12),
(15),
(7);

-- Insert sample Payments
INSERT INTO Payments (amountPaid, paymentStatus) VALUES
(500.00, 'Completed'),
(350.00, 'Pending'),
(450.00, 'Completed');

-- Retrieve all users
SELECT * FROM Users;

-- Retrieve all buses where available seats are greater than 10
SELECT * FROM Buses WHERE availableSeats > 10;

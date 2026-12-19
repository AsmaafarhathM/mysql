const Students = require('./students');
const IdentityCard = require('./identitycard');
const Department = require('./department');
const Courses = require('./courses');
const StudentCourses = require('./studentCourses');
const Bookings = require('./bookings');
const Users = require('./users');
const Buses = require('./buses');
const Payments = require('./payments');

// One-to-One: Students <-> IdentityCard (adds StudentId to identitycards)
Students.hasOne(IdentityCard);
IdentityCard.belongsTo(Students);

// One-to-Many: Department <-> Students (adds departmentId to Students)
Department.hasMany(Students);
Students.belongsTo(Department);

// Many-to-Many: Students <-> Courses via studentCourses
Students.belongsToMany(Courses, { through: StudentCourses });
Courses.belongsToMany(Students, { through: StudentCourses });

// One-to-Many: Users <-> Bookings (adds userId to Bookings)
Users.hasMany(Bookings, { foreignKey: 'userId' });
Bookings.belongsTo(Users, { foreignKey: 'userId', as: 'user' });

// One-to-Many: Buses <-> Bookings (adds busId to Bookings)
Buses.hasMany(Bookings, { foreignKey: 'busId' });
Bookings.belongsTo(Buses, { foreignKey: 'busId', as: 'bus' });

module.exports = {
    Students,
    IdentityCard,
    Department,
    Courses,
    StudentCourses,
    Users,
    Buses,
    Bookings,
    Payments
};

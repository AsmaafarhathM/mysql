const Students = require('./students');
const IdentityCard = require('./identitycard');
const Department = require('./department');
const Courses = require('./courses');
const StudentCourses = require('./studentCourses');

// One-to-One: Students <-> IdentityCard (adds StudentId to identitycards)
Students.hasOne(IdentityCard);
IdentityCard.belongsTo(Students);

// One-to-Many: Department <-> Students (adds departmentId to Students)
Department.hasMany(Students);
Students.belongsTo(Department);

// Many-to-Many: Students <-> Courses via studentCourses
Students.belongsToMany(Courses, { through: StudentCourses });
Courses.belongsToMany(Students, { through: StudentCourses });

module.exports = {
    Students,
    IdentityCard,
    Department,
    Courses,
    StudentCourses
};

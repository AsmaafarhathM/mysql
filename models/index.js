const Students = require('./students');
const IdentityCard = require('./identitycard');
const Department = require('./department');

// One-to-One: Student <-> IdentityCard (adds StudentId to identitycards)
Students.hasOne(IdentityCard);
IdentityCard.belongsTo(Students);

// One-to-Many: Department <-> Students (adds departmentId to Students)
Department.hasMany(Students);
Students.belongsTo(Department);

module.exports = {
    Students,
    IdentityCard,
    Department
};

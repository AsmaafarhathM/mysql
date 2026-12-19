const sequelize = require('../utils/db-connection');
const { Students, IdentityCard, Department, Courses } = require('../models');

async function seedStudentsData() {
    try {
        await sequelize.sync({ force: true });

        // 1. Seed Departments (One-to-Many parent)
        const csDept = await Department.create({ name: 'Computer Science' });
        const mechDept = await Department.create({ name: 'Mechanical' });

        // 2. Seed Students linked to Departments
        const alice = await Students.create({
            name: 'Alice',
            email: 'alice@example.com',
            departmentId: csDept.id
        });
        const bob = await Students.create({
            name: 'Bob',
            email: 'bob@example.com',
            departmentId: csDept.id
        });
        const charlie = await Students.create({
            name: 'Charlie',
            email: 'charlie@example.com',
            departmentId: mechDept.id
        });

        // 3. Seed Identity Cards (One-to-One with Students)
        await IdentityCard.create({ cardNo: 'ID-101', StudentId: alice.id });
        await IdentityCard.create({ cardNo: 'ID-102', StudentId: bob.id });
        await IdentityCard.create({ cardNo: 'ID-103', StudentId: charlie.id });

        // 4. Seed Courses
        const nodeCourse = await Courses.create({ name: 'Node.js' });
        const mysqlCourse = await Courses.create({ name: 'MySQL' });
        const expressCourse = await Courses.create({ name: 'Express' });

        // 5. Enroll Students in Courses (Many-to-Many via studentCourses)
        await alice.addCourses([nodeCourse, mysqlCourse]);
        await bob.addCourses([mysqlCourse, expressCourse]);
        await charlie.addCourses([nodeCourse, expressCourse]);

        // 6. Verify all relationships
        const allStudents = await Students.findAll({
            include: [IdentityCard, Department, Courses]
        });
        console.log(JSON.stringify(allStudents, null, 2));
    } catch (error) {
        console.log(error);
    } finally {
        await sequelize.close();
    }
}

seedStudentsData();

function Student(firstName, lastName, birthYear, grades = []) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.birthYear = birthYear;
  this.grades = grades;

  this.attendance = new Array(25);

  this.getAge = function () {
    const currentYear = new Date().getFullYear();

    return currentYear - this.birthYear;
  };

  this.getAverageGrade = function () {
    if (this.grades.length === 0) {
      return 0;
    }

    const sum = this.grades.reduce((total, grade) => total + grade, 0);

    return sum / this.grades.length;
  };

  this.present = function () {
    const index = this.attendance.findIndex((item) => item === undefined);

    if (index !== -1) {
      this.attendance[index] = true;
    } else {
      console.log(`${this.firstName}: масив відвідуваності вже заповнений`);
    }
  };

  this.absent = function () {
    const index = this.attendance.findIndex((item) => item === undefined);

    if (index !== -1) {
      this.attendance[index] = false;
    } else {
      console.log(`${this.firstName}: масив відвідуваності вже заповнений`);
    }
  };

  this.summary = function () {
    const averageGrade = this.getAverageGrade();

    const presentCount = this.attendance.filter((item) => item === true).length;

    const lessonsCount = this.attendance.filter(
      (item) => item !== undefined,
    ).length;

    const averageAttendance =
      lessonsCount === 0 ? 0 : presentCount / lessonsCount;

    if (averageGrade > 90 && averageAttendance > 0.9) {
      return "Молодець!";
    }

    if (averageGrade > 90 || averageAttendance > 0.9) {
      return "Добре, але можна краще";
    }

    return "Редиска!";
  };
}

// ====================
// Студент №1
// ====================

const student1 = new Student("Олег", "Онищук", 1988, [95, 98, 97, 92, 100]);

for (let i = 0; i < 24; i++) {
  student1.present();
}

student1.absent();

console.log("===== СТУДЕНТ 1 =====");
console.log(student1);

console.log("Вік:", student1.getAge());

console.log("Середній бал:", student1.getAverageGrade());

console.log("Підсумок:", student1.summary());

// ====================
// Студент №2
// ====================

const student2 = new Student("Іван", "Петренко", 2001, [95, 91, 89, 85]);

for (let i = 0; i < 15; i++) {
  student2.present();
}

for (let i = 0; i < 10; i++) {
  student2.absent();
}

console.log("===== СТУДЕНТ 2 =====");
console.log(student2);

console.log("Вік:", student2.getAge());

console.log("Середній бал:", student2.getAverageGrade());

console.log("Підсумок:", student2.summary());

// ====================
// Студент №3
// ====================

const student3 = new Student("Марія", "Шевченко", 2002, [60, 55, 70, 65]);

for (let i = 0; i < 8; i++) {
  student3.present();
}

for (let i = 0; i < 17; i++) {
  student3.absent();
}

console.log("===== СТУДЕНТ 3 =====");
console.log(student3);

console.log("Вік:", student3.getAge());

console.log("Середній бал:", student3.getAverageGrade());

console.log("Підсумок:", student3.summary());

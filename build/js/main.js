"use strict";
// }interface transactions{
//     pizza: number,
//     boha: number,
//     kunu:number
// }
const todaysTransactions = {
    pizza: 30,
    boha: -23,
    kunu: 33,
};
const kunus = "kunu";
console.log(todaysTransactions[kunus]);
console.log(todaysTransactions.kunu);
console.log(todaysTransactions["kunu"]);
const todaysNet = (obj) => {
    let total = 0;
    for (let index in obj) {
        total += obj[index];
    }
    return total;
};
const student = {
    name: "sulaiman haladu yau",
    GPA: 3.83,
    classes: [100, 200, 300],
};
for (const key in student) {
    console.log(`${student[key]}`);
}
Object.keys(student).map((students) => console.log(`${student[students]}`));
const logStudInfo = (student, key) => console.log(`Student's ${key}: ${student[key]}`);
logStudInfo(student, "name");
const myMoney = {
    bonus: 33,
    sidehustle: 19,
    salary: 40,
};
for (const key in myMoney)
    console.log(`${key}: ${myMoney[key]}`);

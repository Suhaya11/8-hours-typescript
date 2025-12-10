interface transactionsObj {
  readonly [index: string]: number;
  pizza: number;
  boha: number;
  kunu: number;
}
// }interface transactions{
//     pizza: number,
//     boha: number,
//     kunu:number
// }
const todaysTransactions: transactionsObj = {
  pizza: 30,
  boha: -23,
  kunu: 33,
};
const kunus: string = "kunu";
console.log(todaysTransactions[kunus]);
console.log(todaysTransactions.kunu);
console.log(todaysTransactions["kunu"]);

const todaysNet = (obj: transactionsObj) => {
  let total = 0;
  for (let index in obj) {
    total += obj[index];
  }
  return total;
};
// todaysTransactions.gyda = 3;
// console.log(todaysNet(todaysTransactions));
////////////////////////////////////
interface Students {
  //   [index: string]: string | number | number[] | undefined;
  name: string;
  GPA: number;
  classes?: number[];
}
const student: Students = {
  name: "sulaiman haladu yau",
  GPA: 3.83,
  classes: [100, 200, 300],
};
for (const key in student) {
  console.log(`${student[key as keyof Students]}`);
}

Object.keys(student).map((students) =>
  console.log(`${student[students as keyof typeof student]}`)
);

const logStudInfo = (student: Students, key: keyof Students): void =>
  console.log(`Student's ${key}: ${student[key]}`);
logStudInfo(student, "name");
/////////////////////////////////////////////////
type Streams = "bonus" | "sidehustle" | "salary";
type Incomes = Record<Streams, number | string>;
const myMoney: Incomes = {
  bonus: 33,
  sidehustle: 19,
  salary: 40,
};
for (const key in myMoney)
  console.log(`${key}: ${myMoney[key as keyof typeof myMoney]}`);

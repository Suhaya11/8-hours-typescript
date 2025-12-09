class Coder {
  secondLang!: string;
  // by Adding ! is removes the error of not initialized which is not recomended for begginers
  constructor(
    public readonly name: string,
    public music: string,
    private age: number,
    protected lang: string = "Typescipt"
  ) {}
  public getAge() {
    return `I'm ${this.age} years old`;
  }
}
const suhaya = new Coder("sulaiman ", "Liya-Liya", 23, "Typescript");
console.log(suhaya.getAge());

class WebDev extends Coder {
  constructor(
    public computer: string,
    name: string,
    music: string,
    age: number,
    lang: string
  ) {
    super(name, music, age, lang);
  }
  getComputer() {
    return `I'm coding ${this.lang} with my ${this.computer}`;
  }
}
const sulaiman = new WebDev(
  "Lenovo X260",
  "sulaiman",
  "Liya Liya",
  29,
  "javaScript"
);
console.log(sulaiman.getComputer());
console.log(sulaiman.getAge());
// console.log(sulaiman.lang)
//////////////////////////////////////////////

interface working {
  name: string;
  instrument: string;
  work(action: string): string;
}

class QuranReader implements working {
  constructor(public name: string, public instrument: string) {}
  work(action: String) {
    return `${this.name} is ${action} the ${this.instrument}`;
  }
}
const quranReader = new QuranReader("sulaimna ", "Holy QurAn");
// console.log(quranReader.work("reading"));

//;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
class Peeps {
  static count: number = 0;
  static getCount() {
    return Peeps.count;
  }
  public id: number;
  constructor(public name: string, public age: number) {
    this.id = ++Peeps.count;
  }
}
const peep1 = new Peeps("suhaya", 22);
const peep12 = new Peeps("suhaya2", 242);
const peep13 = new Peeps("suhaya3", 2426);
const peep14 = new Peeps("suhaya4", 26426);
// console.log(Peeps.getCount());
// console.log(peep13.id);
////////////////////////////////////////////////
//          Getters and Setters

class Bands {
  public dataSet: string[];
  constructor() {
    this.dataSet = [];
  }
  public get data(): string[] {
    return this.dataSet;
  }

  public set data(data) {
    if (
      Array.isArray(data) &&
      data.every((member) => typeof member === "string")
    ) {
      this.dataSet = data;
    } else throw new Error("the value putted is not array of strings");
    return;
  }
}
const firstBand = new Bands();
firstBand.data = ["suhaliman", "suhaya"];
// firstBand.data = 'suhaya'
console.log(firstBand.data);
firstBand.data = [...firstBand.data, "new element ", "newer emelemnts", "888"];
console.log(firstBand.data);

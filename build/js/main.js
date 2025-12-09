"use strict";
class Coder {
    // by Adding ! is removes the error of not initialized which is not recomended for begginers
    constructor(name, music, age, lang = "Typescipt") {
        this.name = name;
        this.music = music;
        this.age = age;
        this.lang = lang;
    }
    getAge() {
        return `I'm ${this.age} years old`;
    }
}
const suhaya = new Coder("sulaiman ", "Liya-Liya", 23, "Typescript");
console.log(suhaya.getAge());
class WebDev extends Coder {
    constructor(computer, name, music, age, lang) {
        super(name, music, age, lang);
        this.computer = computer;
    }
    getComputer() {
        return `I'm coding ${this.lang} with my ${this.computer}`;
    }
}
const sulaiman = new WebDev("Lenovo X260", "sulaiman", "Liya Liya", 29, "javaScript");
console.log(sulaiman.getComputer());
console.log(sulaiman.getAge());
class QuranReader {
    constructor(name, instrument) {
        this.name = name;
        this.instrument = instrument;
    }
    work(action) {
        return `${this.name} is ${action} the ${this.instrument}`;
    }
}
const quranReader = new QuranReader("sulaimna ", "Holy QurAn");
// console.log(quranReader.work("reading"));
//;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
class Peeps {
    static getCount() {
        return Peeps.count;
    }
    constructor(name, age) {
        this.name = name;
        this.age = age;
        this.id = ++Peeps.count;
    }
}
Peeps.count = 0;
const peep1 = new Peeps("suhaya", 22);
const peep12 = new Peeps("suhaya2", 242);
const peep13 = new Peeps("suhaya3", 2426);
const peep14 = new Peeps("suhaya4", 26426);
// console.log(Peeps.getCount());
// console.log(peep13.id);
////////////////////////////////////////////////
//          Getters and Setters
class Bands {
    constructor() {
        this.dataSet = [];
    }
    get data() {
        return this.dataSet;
    }
    set data(data) {
        if (Array.isArray(data) &&
            data.every((member) => typeof member === "string")) {
            this.dataSet = data;
        }
        else
            throw new Error("the value putted is not array of strings");
        return;
    }
}
const firstBand = new Bands();
firstBand.data = ["suhaliman", "suhaya"];
// firstBand.data = 'suhaya'
console.log(firstBand.data);
firstBand.data = [...firstBand.data, "new element ", "newer emelemnts", "888"];
console.log(firstBand.data);

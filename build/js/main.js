"use strict";
const stringEch = (arg) => arg;
// console.log(stringEch("suhaya"));
// console.log(stringEch(["suhay", 22, ["suhay", 33]]));
const isObj = (arg) => typeof arg === "object" && !Array.isArray(arg) && arg !== null;
// console.log(isObj("suhya"));
// console.log(isObj({ name: "suhya" }));
// console.log(isObj(["suhya"]));
// console.log(isObj(null));
const isTrue = (arg) => {
    if (Array.isArray(arg) && !arg.length) {
        return { arg, is: false };
    }
    if (isObj(arg) && !Object.keys(arg))
        return { arg, is: false };
    return { arg, is: !!arg };
};
const checkIsTrue = (arg) => {
    if (Array.isArray(arg) && !arg.length) {
        return { value: arg, is: false };
    }
    if (isObj(arg) && !Object.keys(arg))
        return { value: arg, is: false };
    return { value: arg, is: !!arg };
};
const person = (user) => {
    return user;
};
// person({ name: "suhaya", id: 1 });
// person({ name: "suhaya" });
const getUserInfo = (users, key) => {
    return users.map((user) => user[key]);
};
const myUsers = [
    {
        id: 1,
        name: "sulaiman",
        lang: "typescript",
    },
    {
        id: 2,
        name: "haladu",
        lang: "hausa",
    },
];
console.log("List of names ", getUserInfo(myUsers, "name"));
console.log("List of id's ", getUserInfo(myUsers, "id"));
console.log("List of Languages ", getUserInfo(myUsers, "lang"));
class ObjSetter {
    constructor(value) {
        this.data = value;
    }
    set state(value) {
        this.data = value;
    }
    get state() {
        return this.data;
    }
}
const firstState = new ObjSetter("ushaya");
firstState.state = "sulaiman";
console.log(firstState.state);
const secondState = new ObjSetter(["sulaiman"]);
secondState.state = [true, false, 22, "suhaya"];
console.log(secondState.state);

const stringEch = <T>(arg: T): T => arg;
// console.log(stringEch("suhaya"));
// console.log(stringEch(["suhay", 22, ["suhay", 33]]));
const isObj = <T>(arg: T): boolean =>
  typeof arg === "object" && !Array.isArray(arg) && arg !== null;
// console.log(isObj("suhya"));
// console.log(isObj({ name: "suhya" }));
// console.log(isObj(["suhya"]));
// console.log(isObj(null));

const isTrue = <T>(arg: T): { arg: T; is: boolean } => {
  if (Array.isArray(arg) && !arg.length) {
    return { arg, is: false };
  }
  if (isObj(arg) && !Object.keys(arg as keyof typeof arg))
    return { arg, is: false };
  return { arg, is: !!arg };
};
// console.log(isTrue("suhaya"));
// console.log(isTrue(""));
// console.log(isTrue(0));
// console.log(isTrue([]));
// console.log(isTrue([22]));
// console.log(isTrue(null));
interface boolCheack<T> {
  value: T;
  is: boolean;
}
const checkIsTrue = <T>(arg: T): boolCheack<T> => {
  if (Array.isArray(arg) && !arg.length) {
    return { value: arg, is: false };
  }
  if (isObj(arg) && !Object.keys(arg as keyof typeof arg))
    return { value: arg, is: false };
  return { value: arg, is: !!arg };
};
interface hasId {
  id: number;
}

const person = <T extends hasId>(user: T) => {
  return user;
};
// person({ name: "suhaya", id: 1 });
// person({ name: "suhaya" });
const getUserInfo = <T extends hasId, K extends keyof T>(
  users: T[],
  key: K
): T[K][] => {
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

class ObjSetter<T> {
  private data: T;
  constructor(value: T) {
    this.data = value;
  }
  set state(value: T) {
    this.data = value;
  }
  get state() {
    return this.data;
  }
}
const firstState = new ObjSetter("ushaya");
firstState.state = "sulaiman";
console.log(firstState.state);

const secondState = new ObjSetter<(string | number | boolean)[]>(["sulaiman"]);
secondState.state = [true, false, 22, "suhaya"];
console.log(secondState.state);

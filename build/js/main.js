"use strict";
//utility types
const suhaya = {
    name: "sulaiman",
    score: 3.8,
    title: "final year project",
};
const updateAssignment = (assign, propsToUpdate) => {
    return Object.assign(Object.assign({}, assign), propsToUpdate);
};
console.log(updateAssignment(suhaya, { score: 4.0 }));
console.log(updateAssignment(suhaya, { name: "bashir" }));
const requiredAss = (assign) => {
    //////stupps to database
    return assign;
};
const verifyAss = Object.assign(Object.assign({}, suhaya), { status: true });
updateAssignment(suhaya, { status: true });
requiredAss(Object.assign(Object.assign({}, suhaya), { status: true }));
const hexColor = {
    red: "#ff0000ff",
    blue: "#3b18ffff",
    black: "#000",
};
const studentsGrade = {
    sani: "A",
    suhaya: "B",
    sulaiman: "D",
};
console.log(studentsGrade);
const showStudentsGrade = {
    sani: {
        assgin3: 44,
        assign1: 39,
        assign2: 99,
    },
    sulaiman: {
        assgin3: 44,
        assign1: 39,
        assign2: 99,
    },
    suhaya: {
        assgin3: 44,
        assign1: 39,
        assign2: 99,
    },
};
console.log(showStudentsGrade);
const ShowResult = {
    name: "sulaiman",
    score: 89,
};
const previewResult = {
    name: "sulaiman",
    title: "organic chemistry",
};
// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// Return type
// type assign = { name: string, grade: number }
const createAssign = (name, grade) => {
    return { name, grade, modifier: 33 };
};
const tsAssign = createAssign("sulaiman", 55);
console.log(tsAssign);
const AssignArgs = ["sulaiman", 44];
console.log(AssignArgs);
const newAssign2 = createAssign(...AssignArgs);
console.log(newAssign2);

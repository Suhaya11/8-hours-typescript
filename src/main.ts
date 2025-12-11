//utility types

interface assignment {
  name: string;
  score: number;
  title: string;
  status?: boolean;
}
const suhaya: assignment = {
  name: "sulaiman",
  score: 3.8,
  title: "final year project",
};
const updateAssignment = (
  assign: assignment,
  propsToUpdate: Partial<assignment>
): assignment => {
  return { ...assign, ...propsToUpdate };
};
console.log(updateAssignment(suhaya, { score: 4.0 }));
console.log(updateAssignment(suhaya, { name: "bashir" }));

const requiredAss = (assign: Required<assignment>): assignment => {
  //////stupps to database
  return assign;
};
const verifyAss: Readonly<assignment> = { ...suhaya, status: true };
updateAssignment(suhaya, { status: true });
requiredAss({ ...suhaya, status: true });
const hexColor: Record<string, string> = {
  red: "#ff0000ff",
  blue: "#3b18ffff",
  black: "#000",
};

type students = "sulaiman" | "sani" | "suhaya";
type grades = "A" | "B" | "C" | "D" | "U";
const studentsGrade: Record<students, grades> = {
  sani: "A",
  suhaya: "B",
  sulaiman: "D",
};

console.log(studentsGrade);

interface GradesInterface {
  assign1: number;
  assign2: number;
  assgin3: number;
}
const showStudentsGrade: Record<students, GradesInterface> = {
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

const ShowResult: Pick<assignment, "name" | "score"> = {
  name: "sulaiman",
  score: 89,
};
const previewResult: Omit<assignment, "score" | "status"> = {
  name: "sulaiman",
  title: "organic chemistry",
};
type adjustableGrade = Exclude<grades, "U">;
type highGrades = Extract<grades, "A" | "B">;

/////////////////////////// Non Nullable
type allStudents = "suhyaya" | "sani" | "sule" | "suhayya" | null | undefined;

type legitStudent = NonNullable<allStudents>;

// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// Return type

// type assign = { name: string, grade: number }
const createAssign = (name: string, grade: number) => {
  return { name, grade, modifier: 33 };
};
type assign = ReturnType<typeof createAssign>;

const tsAssign: assign = createAssign("sulaiman", 55);
console.log(tsAssign);

type assignPrams = Parameters<typeof createAssign>;
const AssignArgs: assignPrams = ["sulaiman", 44];
console.log(AssignArgs);
const newAssign2: assign = createAssign(...AssignArgs);
console.log(newAssign2);

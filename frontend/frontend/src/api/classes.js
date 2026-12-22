// Dummy version: no backend needed.
// Data is kept in memory, so it resets when you refresh the page.

let classes = [
  { id: 1, title: "Maths Class 10", subject: "Maths", fee: 500, teacherName: "Meena R" },
  { id: 2, title: "Science Class 9", subject: "Science", fee: 400, teacherName: "Suresh K" },
  { id: 3, title: "English Spoken", subject: "English", fee: 300, teacherName: "Meena R" },
];

const wait = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export async function getClasses() {
  await wait();
  return [...classes];
}

export async function getClass(id) {
  await wait();
  const c = classes.find((x) => x.id === Number(id));
  if (!c) throw new Error("Class not found");
  return c;
}

export async function createClass(data) {
  await wait();
  const c = {
    id: classes.length + 1,
    title: data.title,
    subject: data.subject,
    fee: Number(data.fee),
    teacherName: "You",
  };
  classes.push(c);
  return c;
}
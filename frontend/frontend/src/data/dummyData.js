export const students = [
  { id: 1, name: "Arun Kumar", email: "arun@example.com", phone: "9876500001" },
  { id: 2, name: "Priya S", email: "priya@example.com", phone: "9876500002" },
  { id: 3, name: "Karthik R", email: "karthik@example.com", phone: "9876500003" },
];

// status: "paid" or "unpaid"
export const enrollments = [
  { classId: 1, status: "paid", paymentId: "pay_001" },
  { classId: 2, status: "unpaid", paymentId: null },
];

export const payments = [
  { id: "pay_001", student: "Arun Kumar", classId: 1, amount: 500, date: "2026-12-18", status: "paid" },
  { id: "pay_002", student: "Priya S", classId: 2, amount: 400, date: "2026-12-19", status: "paid" },
  { id: "pay_003", student: "Karthik R", classId: 3, amount: 300, date: "2026-12-20", status: "failed" },
];

export const attendance = [
  { student: "Arun Kumar", joinedAt: "6:00 PM", leftAt: "7:00 PM", minutes: 60 },
  { student: "Priya S", joinedAt: "6:05 PM", leftAt: "6:50 PM", minutes: 45 },
  { student: "Karthik R", joinedAt: "6:10 PM", leftAt: "7:00 PM", minutes: 50 },
];

export const teachers = [
  { id: 1, name: "Meena R", email: "meena@example.com", subject: "Maths" },
  { id: 2, name: "Suresh K", email: "suresh@example.com", subject: "Science" },
];

// status: "upcoming" or "completed"
export const sessions = [
  { id: 1, classId: 1, start: "2026-12-28T18:00", status: "upcoming", attended: null },
  { id: 2, classId: 2, start: "2026-12-29T17:00", status: "upcoming", attended: null },
  { id: 3, classId: 1, start: "2026-12-18T18:00", status: "completed", attended: true },
  { id: 4, classId: 2, start: "2026-12-15T17:00", status: "completed", attended: false },
];

// classId -> list of student ids
export const courseStudents = { 1: [1, 2], 2: [2], 3: [3] };

export const classes = [
  {
    id: 1,
    name: "Mathematics",
    teacher: "Meena R",
    amount: 500,
  },
  {
    id: 2,
    name: "Science",
    teacher: "Suresh K",
    amount: 400,
  },
  {
    id: 3,
    name: "Programming",
    teacher: "Meena R",
    amount: 300,
  },
];
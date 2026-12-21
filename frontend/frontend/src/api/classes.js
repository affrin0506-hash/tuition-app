const API = import.meta.env.VITE_API_URL;

export async function getClasses() {
  const res = await fetch(`${API}/api/classes`);
  if (!res.ok) throw new Error("Could not load classes");
  return res.json();
}

export async function getClass(id) {
  const res = await fetch(`${API}/api/classes/${id}`);
  if (!res.ok) throw new Error("Class not found");
  return res.json();
}

export async function createClass(data) {
  const res = await fetch(`${API}/api/classes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Could not create class");
  return res.json();
}
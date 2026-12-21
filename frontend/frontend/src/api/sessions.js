const API = import.meta.env.VITE_API_URL;

export async function getSessions(classId) {
  const url = classId ? `${API}/api/sessions?classId=${classId}` : `${API}/api/sessions`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Could not load sessions");
  return res.json();
}

export async function createSession(classId, startTime) {
  const res = await fetch(`${API}/api/sessions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ classId, startTime }),
  });
  if (!res.ok) throw new Error("Could not schedule session");
  return res.json();
}
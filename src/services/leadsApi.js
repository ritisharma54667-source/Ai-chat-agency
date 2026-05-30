export async function fetchLeads() {
  const res = await fetch("/api/leads");
  if (!res.ok) throw new Error("Failed to load leads");
  const data = await res.json();
  return Array.isArray(data.leads) ? data.leads : [];
}

export async function createLead(lead) {
  const res = await fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead)
  });

  if (!res.ok) throw new Error("Failed to save lead");
  return res.json();
}

export async function clearLeads() {
  const res = await fetch("/api/leads", { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to clear leads");
  return res.json();
}

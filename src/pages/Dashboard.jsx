import { useCallback, useEffect, useMemo, useState } from "react";
import { clearLeads, fetchLeads } from "../services/leadsApi";

export default function Dashboard() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadLeads = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchLeads();
      setLeads(data);
    } catch {
      setError("Could not load leads. Make sure the dev server is running.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  const stats = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayCount = leads.filter((lead) => lead.createdAt >= today.getTime()).length;
    const whatsappSources = leads.filter((lead) =>
      ["home", "contact", "chat"].includes(lead.source)
    ).length;

    return { total: leads.length, today: todayCount, whatsappSources };
  }, [leads]);

  const handleClear = async () => {
    if (!confirm("Delete all leads? This cannot be undone.")) return;
    try {
      await clearLeads();
      setLeads([]);
    } catch {
      setError("Failed to clear leads.");
    }
  };

  return (
    <>
      <section className="page-hero page-hero-small">
        <div className="section-inner">
          <h1>Lead Dashboard</h1>
          <p>Track inquiries from your website forms and chat widget in one place.</p>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          {error ? <div className="alert error">{error}</div> : null}

          <div className="dashboard-row">
            <div className="stat-card">
              <div className="stat-label">Total leads</div>
              <div className="stat-value">{stats.total}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Today</div>
              <div className="stat-value">{stats.today}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">From website</div>
              <div className="stat-value">{stats.whatsappSources}</div>
            </div>
            <button className="ghost-button" onClick={loadLeads}>
              Refresh
            </button>
            <button className="ghost-button danger" onClick={handleClear}>
              Clear all
            </button>
          </div>

          {loading ? (
            <div className="empty-state">Loading leads...</div>
          ) : stats.total === 0 ? (
            <div className="empty-state">
              No leads yet. Submit the form on Home or Contact, or ask visitors to use the chat widget.
            </div>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Message</th>
                    <th>Source</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.id}>
                      <td>{lead.name || "—"}</td>
                      <td>{lead.phone || "—"}</td>
                      <td>{lead.email || "—"}</td>
                      <td className="message-cell">{lead.message || "—"}</td>
                      <td>
                        <span className="source-badge">{lead.source || "website"}</span>
                      </td>
                      <td>{new Date(lead.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

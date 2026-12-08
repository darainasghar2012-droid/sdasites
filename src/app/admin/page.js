"use client";

import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [projects, setProjects] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [project, setProject] = useState(null);
  const [reply, setReply] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("");

  async function loadProjects() {
    const response = await fetch("/api/admin/projects");
    if (response.status === 401) {
      window.location.href = "/admin/login";
      return;
    }
    const data = await response.json();
    setProjects(data.projects || []);
  }

  async function loadProject(id) {
    setSelectedId(id);
    const response = await fetch(`/api/admin/projects/${encodeURIComponent(id)}`);
    if (!response.ok) return;
    const data = await response.json();
    setProject(data.project);
    setReply("");
    setNotes(data.project.internal_notes || "");
  }

  useEffect(() => {
    let active = true;
    fetch("/api/admin/projects")
      .then(async (response) => {
        if (response.status === 401) {
          window.location.href = "/admin/login";
          return null;
        }
        if (!response.ok) throw new Error("Could not load projects");
        return response.json();
      })
      .then((data) => {
        if (active && data) setProjects(data.projects || []);
      })
      .catch(() => {
        if (active) setStatus("Could not load the project inbox");
      });
    return () => { active = false; };
  }, []);

  async function save(changes) {
    if (!project) return;
    setStatus("Saving…");
    const response = await fetch(`/api/admin/projects/${encodeURIComponent(project.id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(changes),
    });
    if (response.ok) {
      const data = await response.json();
      setProject(data.project);
      setReply("");
      setStatus("Saved");
      await loadProjects();
    } else {
      setStatus("Could not save");
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  return (
    <main className="page admin-shell">
      <div className="admin-topbar"><div><p className="eyebrow">SDASites</p><h1>Project Inbox</h1></div><button type="button" className="text-link" onClick={logout}>Sign out</button></div>
      <div className="admin-layout">
        <aside className="project-list">
          <p className="footer-label">{projects.length} {projects.length === 1 ? "enquiry" : "enquiries"}</p>
          {projects.map((item) => (
            <button type="button" key={item.id} className={selectedId === item.id ? "selected" : ""} onClick={() => loadProject(item.id)}>
              <span className={`status-dot status-${String(item.status).toLowerCase().replaceAll(" ", "-")}`} />
              <span><strong>{item.name}</strong><small>{item.service}</small></span>
            </button>
          ))}
          {!projects.length && <p className="body-copy">No project enquiries yet.</p>}
        </aside>
        <section className="project-detail">
          {!project ? <div className="admin-empty"><h2>Select a project</h2><p>Project details and replies will appear here.</p></div> : <>
            <div className="project-detail-head"><div><p className="eyebrow">Project enquiry</p><h2>{project.name}</h2></div><select value={project.status || "New"} onChange={(event) => save({ status: event.target.value })}><option>New</option><option>Reviewing</option><option>Proposal Sent</option><option>Active</option><option>Completed</option></select></div>
            <dl className="project-meta"><div><dt>Email</dt><dd><a href={`mailto:${project.email}`}>{project.email}</a></dd></div><div><dt>Business</dt><dd>{project.business || "Not provided"}</dd></div><div><dt>Phone</dt><dd>{project.phone || "Not provided"}</dd></div><div><dt>Service</dt><dd>{project.service}</dd></div><div><dt>Budget</dt><dd>{project.budget || "Not provided"}</dd></div></dl>
            <div className="project-details"><p className="footer-label">Project details</p><p>{project.details}</p></div>
            <div className="admin-notes"><label htmlFor="notes">Internal notes</label><textarea id="notes" rows="4" value={notes} onChange={(event) => setNotes(event.target.value)} /><button type="button" className="button button-light" onClick={() => save({ internal_notes: notes })}>Save Notes</button></div>
            <div className="admin-reply"><label htmlFor="reply">Reply to {project.name}</label><textarea id="reply" rows="6" value={reply} onChange={(event) => setReply(event.target.value)} placeholder="Write a reply…" /><button type="button" className="button button-dark" disabled={!reply.trim()} onClick={() => save({ reply })}>Send Reply <span>↗</span></button></div>
            {status && <p className="form-status" role="status">{status}</p>}
          </>}
        </section>
      </div>
    </main>
  );
}

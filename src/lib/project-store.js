import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

const localFile = path.join(process.cwd(), ".data", "projects.json");

async function readLocal() {
  try {
    return JSON.parse(await fs.readFile(localFile, "utf8"));
  } catch {
    return [];
  }
}

async function writeLocal(projects) {
  await fs.mkdir(path.dirname(localFile), { recursive: true });
  await fs.writeFile(localFile, JSON.stringify(projects, null, 2));
}

function supabaseConfigured() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

async function supabase(method, table, { id, body, search } = {}) {
  const base = process.env.SUPABASE_URL.replace(/\/$/, "");
  let url = `${base}/rest/v1/${table}`;
  if (id) url += `?id=eq.${encodeURIComponent(id)}`;
  if (search) url += `?${search}`;
  const response = await fetch(url, {
    method,
    headers: {
      apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
      "Content-Type": "application/json",
      Prefer: method === "POST" ? "return=representation" : "return=representation",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) throw new Error(`Storage request failed: ${await response.text()}`);
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export async function createProject(input) {
  if (supabaseConfigured()) {
    const [project] = await supabase("POST", "projects", { body: input });
    return project;
  }
  const projects = await readLocal();
  const project = {
    id: crypto.randomUUID(),
    ...input,
    status: "New",
    messages: [],
    created_at: new Date().toISOString(),
  };
  projects.unshift(project);
  await writeLocal(projects);
  return project;
}

export async function listProjects() {
  if (supabaseConfigured()) {
    return supabase("GET", "projects", { search: "select=*&order=created_at.desc" });
  }
  return readLocal();
}

export async function getProject(id) {
  if (supabaseConfigured()) {
    const projects = await supabase("GET", "projects", { id });
    return projects?.[0] || null;
  }
  const projects = await readLocal();
  return projects.find((project) => project.id === id) || null;
}

export async function updateProject(id, changes) {
  if (supabaseConfigured()) {
    const projects = await supabase("PATCH", "projects", { id, body: changes });
    return projects?.[0] || null;
  }
  const projects = await readLocal();
  const index = projects.findIndex((project) => project.id === id);
  if (index === -1) return null;
  projects[index] = { ...projects[index], ...changes, updated_at: new Date().toISOString() };
  await writeLocal(projects);
  return projects[index];
}

"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface UserRow {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "author" | "reader";
  isActive: boolean;
  lastLoginAt?: string | null;
  createdAt?: string | null;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"admin" | "editor" | "author" | "reader">("author");
  const [filter, setFilter] = useState<"all" | "staff" | "readers">("all");
  const [error, setError] = useState("");

  async function load() {
    const res = await fetch("/api/admin/users");
    if (!res.ok) {
      setError("Admin access required to manage users.");
      return;
    }
    const data = await res.json();
    setUsers(data.users || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to create user");
      return;
    }
    setName("");
    setEmail("");
    setPassword("");
    load();
  }

  const staffCount = users.filter((u) => u.role !== "reader").length;
  const readerCount = users.filter((u) => u.role === "reader").length;
  const visibleUsers = users.filter((u) => {
    if (filter === "staff") return u.role !== "reader";
    if (filter === "readers") return u.role === "reader";
    return true;
  });

  function formatDateTime(val?: string | null) {
    if (!val) return "Never";
    const d = new Date(val);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <AdminShell
      title="Users & Roles"
      subtitle="Manage CMS staff and view registered reader accounts"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleCreate}
          className="bg-white p-5 rounded-xl border border-slate-200 space-y-4 h-fit"
        >
          <h2 className="font-semibold">Add User</h2>
          {error && (
            <p className="text-xs text-red-600 bg-red-50 p-2 rounded">{error}</p>
          )}
          <input
            type="text"
            required
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="password"
            required
            placeholder="Password (min 6 chars)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
          <select
            value={role}
            onChange={(e) =>
              setRole(e.target.value as "admin" | "editor" | "author" | "reader")
            }
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
          >
            <option value="author">Author</option>
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
            <option value="reader">Reader</option>
          </select>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 bg-red-600 text-white py-2 rounded-lg text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            Create User
          </button>
        </form>

        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 flex flex-wrap items-center gap-2 bg-slate-50/70">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                filter === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              All ({users.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter("staff")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                filter === "staff"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              Staff ({staffCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter("readers")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                filter === "readers"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              Readers ({readerCount})
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                  <th className="p-3.5">Name</th>
                  <th className="p-3.5">Email</th>
                  <th className="p-3.5">Role</th>
                  <th className="p-3.5">Last Login</th>
                  <th className="p-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleUsers.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-6 text-center text-slate-500">
                      No users found.
                    </td>
                  </tr>
                )}
                {visibleUsers.map((u) => (
                  <tr key={u._id} className="hover:bg-slate-50">
                    <td className="p-3.5 font-medium text-slate-900">{u.name}</td>
                    <td className="p-3.5 text-slate-600">{u.email}</td>
                    <td className="p-3.5">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full uppercase text-[11px] font-semibold ${
                          u.role === "reader"
                            ? "bg-emerald-50 text-emerald-700"
                            : u.role === "admin"
                            ? "bg-purple-50 text-purple-700"
                            : "bg-blue-50 text-blue-700"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="p-3.5 text-xs text-slate-500 whitespace-nowrap">
                      {formatDateTime(u.lastLoginAt)}
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        type="button"
                        onClick={async () => {
                          if (!confirm("Delete this user?")) return;
                          await fetch(`/api/admin/users/${u._id}`, {
                            method: "DELETE",
                          });
                          load();
                        }}
                        className="p-1.5 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

"use client";
import React, { useState } from "react";
import GlassPanel from "./GlassPanel";

type Row = {
  id: number;
  name: string;
  email: string;
  role: string;
};
const allRows: Row[] = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Admin" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", role: "User" },
  { id: 3, name: "Carol Lee", email: "carol@example.com", role: "User" },
  { id: 4, name: "David Brown", email: "david@example.com", role: "Manager" },
  { id: 5, name: "Eve Davis", email: "eve@example.com", role: "User" },
  { id: 6, name: "Frank Wilson", email: "frank@example.com", role: "User" },
  // Add more for pagination...
];
const ROWS_PER_PAGE = 4;

export default function PaginatedTable() {
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(allRows.length / ROWS_PER_PAGE);
  const currentRows = allRows.slice(
    page * ROWS_PER_PAGE,
    (page + 1) * ROWS_PER_PAGE
  );

  return (
    <GlassPanel className="mt-8 p-6">
      <h2 className="text-xl font-extrabold text-brand-dark mb-3">
        User Table
      </h2>
      <table className="w-full text-left">
        <thead>
          <tr className="text-gray-700 dark:text-gray-100">
            <th className="py-2 px-2">ID</th>
            <th className="py-2 px-2">Name</th>
            <th className="py-2 px-2">Email</th>
            <th className="py-2 px-2">Role</th>
          </tr>
        </thead>
        <tbody>
          {currentRows.map((row) => (
            <tr
              key={row.id}
              className="hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <td className="py-2 px-2">{row.id}</td>
              <td className="py-2 px-2">{row.name}</td>
              <td className="py-2 px-2">{row.email}</td>
              <td className="py-2 px-2">{row.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => setPage(Math.max(page - 1, 0))}
          disabled={page === 0}
          className={`px-3 py-1 rounded font-medium ${
            page === 0
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-brand text-white hover:bg-brand-light"
          }`}
        >
          Previous
        </button>
        <span className="text-gray-500">
          Page {page + 1} of {pageCount}
        </span>
        <button
          onClick={() => setPage(Math.min(page + 1, pageCount - 1))}
          disabled={page === pageCount - 1}
          className={`px-3 py-1 rounded font-medium ${
            page === pageCount - 1
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-brand text-white hover:bg-brand-light"
          }`}
        >
          Next
        </button>
      </div>
    </GlassPanel>
  );
}

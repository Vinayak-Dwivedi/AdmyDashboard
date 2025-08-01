"use client";

import { useState } from "react";
import { Toaster, toast } from "sonner";
import OverviewCards from "./OverviewCards";
import DashboardCharts from "./DashboardCharts";
import PaginatedTable from "./PaginatedTable";
import ExportModal from "./ExportModal";
import { exportCSV, exportPDF } from "../export"; // Or ../utils/export
import { MoonIcon, SunIcon, BellIcon } from "@heroicons/react/24/outline";
import { useTheme } from "next-themes";
import { useEffect } from "react";

export default function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <main className="min-h-screen bg-gradient-to-tr from-brand-dark via-brand-light to-green-200 dark:from-gray-900 dark:via-brand-dark dark:to-brand-light px-6 py-8">
      <Toaster richColors position="bottom-right" />
      <header className="flex items-center justify-between mb-8">
        {/* Brand */}
        <h1 className="text-3xl font-extrabold tracking-tight flex items-end gap-1">
          <span className="text-brand drop-shadow">AD</span>
          <span className="text-white">my</span>
          <span className="text-brand-dark dark:text-white">BRAND</span>
          <span className="ml-2 text-lg text-gray-500 dark:text-gray-200">
            Insights Dashboard
          </span>
        </h1>
        {/* Controls */}
        <div className="flex items-center gap-3">
          {/* Search bar */}
          <div className="relative hidden md:block">
            <input
              className="pl-10 pr-3 py-2 rounded-lg bg-white/20 dark:bg-gray-800 text-gray-900 dark:text-gray-50 placeholder-gray-400 focus:ring-2 focus:ring-brand"
              placeholder="Search…"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m1.4-5.4a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          {/* Notification bell */}
          <button className="relative p-2 rounded-lg bg-white/10 text-white hover:bg-white/20">
            <BellIcon className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500" />
          </button>
          {/* Theme toggle */}
          {mounted && (
            <button
              className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle dark mode"
            >
              {theme === "dark" ? (
                <SunIcon className="h-5 w-5" />
              ) : (
                <MoonIcon className="h-5 w-5" />
              )}
            </button>
          )}
          {/* Export */}
          <button
            className="ml-2 bg-brand text-white px-4 py-2 rounded-md font-medium hover:bg-brand-light transition"
            onClick={() => setModalOpen(true)}
          >
            Export Data
          </button>
        </div>
      </header>
      <OverviewCards />
      <DashboardCharts />
      <PaginatedTable />
      <ExportModal
        open={modalOpen}
        setOpen={setModalOpen}
        onExportPDF={() => {
          exportPDF();
          toast.success("PDF exported!");
        }}
        onExportCSV={() => {
          exportCSV();
          toast.success("CSV exported!");
        }}
      />
    </main>
  );
}

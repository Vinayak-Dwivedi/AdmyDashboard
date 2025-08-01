"use client";
import GlassPanel from "./GlassPanel";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", Users: 400, Revenue: 2400 },
  { name: "Feb", Users: 300, Revenue: 2210 },
  // ...more
];

export default function BarChartPanel() {
  return (
    <GlassPanel className="p-6">
      <h2 className="text-lg font-extrabold text-brand-dark mb-4">Bar Chart</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="Users" fill="#6366F1" />
          <Bar dataKey="Revenue" fill="#10B981" />
        </BarChart>
      </ResponsiveContainer>
    </GlassPanel>
  );
}

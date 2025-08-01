"use client";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import GlassPanel from "./GlassPanel";

type DataPoint = { name: string; Users: number; Revenue: number };
const data: DataPoint[] = [
  { name: "Jan", Users: 400, Revenue: 2400 },
  { name: "Feb", Users: 300, Revenue: 2210 },
  // ...more months
];

export default function AnalyticsChart() {
  return (
   
      <GlassPanel className="p-6">
        <h2 className="text-xl font-semibold mb-4">User & Revenue Trends</h2>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="Users" stroke="#6366F1" />
            <Line type="monotone" dataKey="Revenue" stroke="#10B981" />
          </LineChart>
        </ResponsiveContainer>
      </GlassPanel>

  );
}

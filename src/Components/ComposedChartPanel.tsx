"use client";
import {
  ComposedChart,
  Line,
  Area,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const composedData = [
  { name: "Jan", users: 200, sales: 240, earnings: 400 },
  { name: "Feb", users: 300, sales: 139, earnings: 221 },
  // add more months
];

export default function ComposedChartPanel() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mt-8">
      <h2 className="text-lg font-semibold mb-4">Composed Chart</h2>
      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={composedData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Area
            type="monotone"
            dataKey="earnings"
            fill="#bbf7d0"
            stroke="#10B981"
          />
          <Bar dataKey="sales" barSize={20} fill="#6366F1" />
          <Line type="monotone" dataKey="users" stroke="#F43F5E" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

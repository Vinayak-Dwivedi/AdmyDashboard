"use client";
import {
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const areaData = [
  { name: "Jan", Conversions: 200, Growth: 25 },
  { name: "Feb", Conversions: 250, Growth: 29 },
  // add more months
];

export default function AreaChartPanel() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mt-8">
      <h2 className="text-lg font-semibold mb-4">Area Chart</h2>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={areaData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="Conversions"
            stroke="#8884d8"
            fill="#8884d8"
          />
          <Area
            type="monotone"
            dataKey="Growth"
            stroke="#10B981"
            fill="#bbf7d0"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

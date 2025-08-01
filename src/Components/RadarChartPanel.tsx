"use client";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

const radarData = [
  { subject: "Marketing", A: 120, B: 110 },
  { subject: "Sales", A: 98, B: 130 },
  { subject: "Support", A: 86, B: 130 },
  { subject: "Tech", A: 99, B: 100 },
  { subject: "Analytics", A: 85, B: 90 },
];

export default function RadarChartPanel() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mt-8">
      <h2 className="text-lg font-semibold mb-4">Radar Chart</h2>
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart data={radarData}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" />
          <PolarRadiusAxis />
          <Tooltip />
          <Legend />
          <Radar
            name="Allocated"
            dataKey="A"
            stroke="#6366F1"
            fill="#6366F1"
            fillOpacity={0.6}
          />
          <Radar
            name="Used"
            dataKey="B"
            stroke="#F43F5E"
            fill="#F43F5E"
            fillOpacity={0.4}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

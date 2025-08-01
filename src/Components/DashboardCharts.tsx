import Tabs from "./Tabs";
import BarChartPanel from "./BarChartPanel";
import AreaChartPanel from "./AreaChartPanel";
import PieChartPanel from "./PieChartPanel";
import RadarChartPanel from "./RadarChartPanel";
import ComposedChartPanel from "./ComposedChartPanel";

export default function DashboardCharts() {
  return (
    <Tabs
      tabs={["Bar", "Area", "Pie", "Radar", "Composed"]}
      components={[
        <BarChartPanel key="bar" />,
        <AreaChartPanel key="area" />,
        <PieChartPanel key="pie" />,
        <RadarChartPanel key="radar" />,
        <ComposedChartPanel key="composed" />,
      ]}
    />
  );
}

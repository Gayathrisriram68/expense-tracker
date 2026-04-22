import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#ff8fab", "#ffd97d", "#deaaff", "#7bf1a8", "#ff9770", "#a9def9", "#d5bdaf", "#7371fc", "#f9dcc4", "#f4eea9"];

type ChartData = {
  name: string;
  value: number;
};

type DonutChartProps = {
  data: ChartData[];
};

const DonutChart: React.FC<DonutChartProps> = ({ data }) => {
  return (
    <div className="w-full h-80 flex justify-center items-center bg-cyan-700 rounded-xl select-none">
       <ResponsiveContainer>
      <PieChart style={{ pointerEvents: "none", outline: "none", userSelect: "none" }}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell
              key={`${entry.name}-${index}`}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>

        <Tooltip cursor={false} />
        <Legend />
      </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DonutChart;
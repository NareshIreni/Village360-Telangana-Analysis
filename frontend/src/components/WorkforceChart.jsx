import { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function CustomTooltip({ active, payload, totalWorkers }) {
  if (active && payload && payload.length) {
    const name = payload[0].name;
    const value = payload[0].value;
    const percentage = (value / totalWorkers) * 100;
    return (
      <div className="custom-tooltip">
        <p>{name} Worker Population</p>
        <p>{value.toLocaleString("en-IN")}</p>
        <p>{percentage.toFixed(2)}%</p>
      </div>
    );
  }

  return null;
}

function WorkforceChart() {
  const [workforceData, setWorkforceData] = useState([]);
  const COLORS = ["#3b82f6", "#f59e0b"];

  useEffect(() => {
  fetch("http://localhost:5000/api/workforce")
    .then((response) => response.json())
    .then((data) => {
      const mainWorkers = data.reduce((sum, district) => {
        return sum + Number(district.main_workers || 0);
      }, 0);

const marginalWorkers = data.reduce((sum, district) => {
        return sum + Number(district.marginal_workers || 0);
      }, 0);

setWorkforceData([
        { name: "Main Workers", value: mainWorkers },
        { name: "Marginal Workers", value: marginalWorkers }
      ]);
    })
    .catch((error) => console.error(error));
}, []);

return (
    <div className="chart-container">
      <h2>Main Workers vs Marginal Workers</h2>
  <ResponsiveContainer width="100%" height={300}>
      <PieChart >
<Pie
          data={workforceData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
        >
{workforceData.map((entry, index) => (
            <Cell key={entry.name} fill={COLORS[index]} />

          ))}
        </Pie>

<Tooltip
  content={
    <CustomTooltip
      totalWorkers={workforceData.reduce(
        (sum, item) => sum + item.value,
        0
      )}
    />
  }
/>      <Legend />

              </PieChart>

</ResponsiveContainer>
    </div>
  );
}

export default WorkforceChart;
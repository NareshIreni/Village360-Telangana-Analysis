import { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function CustomTooltip({ active, payload, totalPopulation }) {
  if (active && payload && payload.length) {
    const name = payload[0].name;
    const value = payload[0].value;
    const percentage = (value / totalPopulation) * 100;

    return (
      <div className="custom-tooltip">
        <p>{name} Population</p>
        <p>{value.toLocaleString("en-IN")}</p>
        <p>{percentage.toFixed(2)}%</p>
      </div>
    );
  }

  return null;
}

function LiteracyChart() {
  const [literacyData, setLiteracyData] = useState([]);
  const COLORS = ["#10b981", "#f59e0b"];

  useEffect(() => {
    fetch("http://localhost:5000/api/social-development")
      .then((response) => response.json())
      .then((data) => {
        const totalLiterate = data.reduce((sum, district) => {
          return sum + Number(district.literate_population || 0);
        }, 0);

        const totalIlliterate = data.reduce((sum, district) => {
          return sum + Number(district.illiterate_population || 0);
        }, 0);

        setLiteracyData([
          { name: "Literate", value: totalLiterate },
          { name: "Illiterate", value: totalIlliterate }
        ]);
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="chart-container">
      <h2>Literate vs Illiterate Population</h2>
  <ResponsiveContainer width="100%" height={300}>
<PieChart>
        <Pie
          data={literacyData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
        >
          {literacyData.map((entry, index) => (
            <Cell key={entry.name} fill={COLORS[index]} />

          ))}
        </Pie>

       <Tooltip
content={
<CustomTooltip
totalPopulation={literacyData.reduce(
(sum, item) => sum + item.value,
0
)}
/>
}
/>
        <Legend />
              </PieChart>

</ResponsiveContainer>

    </div>
  );
}

export default LiteracyChart;
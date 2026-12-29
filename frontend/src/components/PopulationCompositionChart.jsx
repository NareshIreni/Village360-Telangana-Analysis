import { useState, useEffect } from "react";
import {PieChart,Pie,Cell,Tooltip,Legend,ResponsiveContainer} from "recharts";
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

function PopulationCompositionChart() {
  const [populationData, setPopulationData] = useState([]);
  const COLORS = ["#f59e0b", "#3b82f6"];

useEffect(() => {
  fetch("http://localhost:5000/api/demographics")
    .then((response) => response.json())
    .then((data) => {
      const totalPopulation = data.reduce((sum, district) => {
        return sum + Number(district.total_population || 0);
      }, 0);

      const totalChildren = data.reduce((sum, district) => {
        return sum + Number(district.child_population || 0);
      }, 0);

      const totalAdults = totalPopulation - totalChildren;

      setPopulationData([
        { name: "Children", value: totalChildren },
        { name: "Adults", value: totalAdults }
      ]);
    })
    .catch((error) => console.error(error));
}, []);


  return (
    <div className="chart-container">
      <h2>Child vs Adult Population</h2>
  <ResponsiveContainer width="100%" height={300}>
      <PieChart >
<Pie
          data={populationData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
        >
{populationData.map((entry, index) => (
            <Cell key={entry.name} fill={COLORS[index]} />

          ))}
        </Pie>

<Tooltip
  content={
    <CustomTooltip
      totalPopulation={populationData.reduce(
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

export default PopulationCompositionChart;
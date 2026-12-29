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

function SocialGroupChart() {
  const [socialData, setSocialData] = useState([]);
  const COLORS = ["#8b5cf6", "#14b8a6"];

useEffect(() => {
  fetch("http://localhost:5000/api/demographics")
    .then((response) => response.json())
    .then((data) => {
      const scPopulation = data.reduce((sum, district) => {
        return sum + Number(district.sc_population || 0);
      }, 0);

      const stPopulation = data.reduce((sum, district) => {
        return sum + Number(district.st_population || 0);
      }, 0);

      setSocialData([
        { name: "SC Population", value: scPopulation },
        { name: "ST Population", value: stPopulation }
      ]);
    })
    .catch((error) => console.error(error));
}, []);


  return (
    <div className="chart-container">
      <h2>SC vs ST Population</h2>
  <ResponsiveContainer width="100%" height={300}>
      <PieChart >
<Pie
          data={socialData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
        >
{socialData.map((entry, index) => (
            <Cell key={entry.name} fill={COLORS[index]} />

          ))}
        </Pie>

<Tooltip
  content={
    <CustomTooltip
      totalPopulation={socialData.reduce(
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

export default SocialGroupChart;
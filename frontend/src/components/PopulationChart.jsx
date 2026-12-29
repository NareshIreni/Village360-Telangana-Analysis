import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, Tooltip,Legend,ResponsiveContainer } from "recharts";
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
function PopulationChart() {
  const [populationData, setPopulationData] = useState([]);

  const COLORS = ["#3b82f6", "#ec4899"];
  const totalPopulation = populationData.reduce((sum, item) => {
  return sum + item.value;
}, 0);

  useEffect(() => {
    fetch("http://localhost:5000/api/demographics")
      .then((response) => response.json())
      .then((data) => {
        const totalMale = data.reduce((sum, district) => {
          return sum + Number(district.male_population || 0);
        }, 0);

        const totalFemale = data.reduce((sum, district) => {
          return sum + Number(district.female_population || 0);
        }, 0);

        setPopulationData([
          { name: "Male", value: totalMale },
          { name: "Female", value: totalFemale }
        ]);
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="chart-container">
      <h2>Male vs Female Population</h2>
  <ResponsiveContainer width="100%" height={300}>
      <PieChart width={350} height={300}>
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
    <CustomTooltip totalPopulation={totalPopulation} />
  }
/>
        <Legend />
              </PieChart>

</ResponsiveContainer>


    </div>
  );
}

export default PopulationChart;
import { useState, useEffect } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function DistrictLiteracyRateChart() {
  const [literacyRateData, setLiteracyRateData] = useState([]);

  useEffect(() => {
  fetch("http://localhost:5000/api/social-development")
    .then((response) => response.json())
    .then((data) => {

        const formattedData = data.filter((district) => {
  return district.literacy_rate !== null;
});
        const chartData = formattedData.map((district) => {
  return {
    district: district.district_name_en,
    rate: Number(district.literacy_rate)
  };
  });
    chartData.sort((a, b) => b.rate - a.rate);

    setLiteracyRateData(chartData);

    })

    .catch((error) => console.error(error));


}, []);

return (
  <div className="chart-container district-literacy-chart">
    <h2>District-wise Literate Population Share (%)</h2>

    <div className="district-chart-scroll">
      <div className="district-chart-inner">

        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={literacyRateData}
            layout="vertical"
            margin={{ top: 10, right: 30, left: 20, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              type="number"
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
            />

            <YAxis
              type="category"
              dataKey="district"
              width={150}
            />

            <Tooltip
              formatter={(value) => `${Number(value).toFixed(2)}%`}
            />

            <Bar
              dataKey="rate"
              fill="#6366f1"
              name="Literate Population Share"
            />
          </BarChart>
        </ResponsiveContainer>

      </div>
    </div>
  </div>
);

}
export default DistrictLiteracyRateChart;
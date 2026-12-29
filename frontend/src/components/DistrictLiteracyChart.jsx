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

function DistrictLiteracyChart() {
  const [literacyData, setLiteracyData] = useState([]);

  useEffect(() => {
fetch("http://localhost:5000/api/social-development")
.then((response) => response.json())
 .then((data) => { const formattedData = data.filter((district) => {
return district.literate_population !== null;

});

const chartData = formattedData.map((district) => {
  return {
    district: district.district_name_en,
    literate: Number(district.literate_population)
  };
});
chartData.sort((a, b) => b.literate - a.literate);
setLiteracyData(chartData);

})
    .catch((error) => console.error(error));
},[]);

return (
  <div className="chart-container district-literacy-chart">
    <h2>District-wise Literate Population</h2>

    <div className="district-chart-scroll">
      <div className="district-chart-inner">

        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={literacyData}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              type="number"
              tickFormatter={(value) =>
                (value / 100000).toFixed(0) + "L"
              }
            />

            <YAxis
              type="category"
              dataKey="district"
              width={110}
            />

            <Tooltip
              formatter={(value) =>
                Number(value).toLocaleString("en-IN")
              }
            />

            <Bar
              dataKey="literate"
              fill="#10b981"
              name="Literate Population"
            />
          </BarChart>
        </ResponsiveContainer>

      </div>
    </div>
  </div>
);

}
export default DistrictLiteracyChart;

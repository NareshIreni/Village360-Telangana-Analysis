import './App.css'
import { useState,useEffect } from 'react'
import PopulationChart from "./components/PopulationChart";
import PopulationCompositionChart from "./components/PopulationCompositionChart";
import SocialGroupChart from "./components/SocialGroupChart";
import WorkforceChart from "./components/WorkforceChart";
import GenderWorkforceChart from "./components/GenderWorkforceChart";
import LiteracyChart from "./components/LiteracyChart";
import DistrictLiteracyChart from "./components/DistrictLiteracyChart";
import DistrictLiteracyRateChart from "./components/DistrictLiteracyRateChart";
function App() {

  const [population, setPopulation] = useState(0)
const [totalVillages, setTotalVillages] = useState(0)

const [malePopulation, setMalePopulation] = useState(0)
const [femalePopulation, setFemalePopulation] = useState(0)
const [childPopulation, setChildPopulation] = useState(0)
const [scPopulation, setScPopulation] = useState(0)
const [stPopulation, setStPopulation] = useState(0)

const [totalWorkers, setTotalWorkers] = useState(0)
const [maleWorkers, setMaleWorkers] = useState(0)
const [femaleWorkers, setFemaleWorkers] = useState(0)
const [mainWorkers, setMainWorkers] = useState(0)
const [marginalWorkers, setMarginalWorkers] = useState(0)
const [nonWorkers, setNonWorkers] = useState(0)

const [literacyRate, setLiteracyRate] = useState(0)
const [literatePopulation, setLiteratePopulation] = useState(0)
const [illiteratePopulation, setIlliteratePopulation] = useState(0)
const [districts, setDistricts] = useState([])
const [selectedDistrict, setSelectedDistrict] = useState("")
const [demographicData, setDemographicData] = useState([])
const [subdistrictDemographicData, setSubdistrictDemographicData] = useState(null)
const [villageDemographicData, setVillageDemographicData] = useState(null)
const [subdistricts, setSubdistricts] = useState([])
const [selectedSubdistrict, setSelectedSubdistrict] = useState("")
const [villages, setVillages] = useState([])
const [selectedVillage, setSelectedVillage] = useState("")
const [activePage, setActivePage] = useState("Overview")

  useEffect(() => {
  fetch("http://localhost:5000/api/demographics")
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
      return response.json();
    })
    .then(data => {

      const totals = data.reduce((acc, district) => {

        if (district.total_population != null) {
          acc.total += Number(district.total_population);
        }

        if (district.male_population != null) {
          acc.male += Number(district.male_population);
        }

        if (district.female_population != null) {
          acc.female += Number(district.female_population);
        }

        if (district.child_population != null) {
          acc.child += Number(district.child_population);
        }

        if (district.sc_population != null) {
          acc.sc += Number(district.sc_population);
        }

        if (district.st_population != null) {
          acc.st += Number(district.st_population);
        }

        return acc;

      }, {
        total: 0,
        male: 0,
        female: 0,
        child: 0,
        sc: 0,
        st: 0
      });
setDemographicData(data);
setPopulation(totals.total);
setMalePopulation(totals.male);
setFemalePopulation(totals.female);
setChildPopulation(totals.child);
setScPopulation(totals.sc);
setStPopulation(totals.st);

    })
    .catch(error => console.error(error));

}, []);

  useEffect(() => {
  fetch("http://localhost:5000/api/villages/count")
    .then(response => {
      if (!response.ok) {
throw new Error("Failed to fetch data");
}
return response.json();
})
.then(data => {
setTotalVillages(Number(data[0].total_villages));
})
.catch((error) => console.error(error));
},[]);
  useEffect(() => {
  fetch("http://localhost:5000/api/workforce")
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to fetch workforce data")
      }
      return response.json()
    })
    .then(data => {
      const totals = data.reduce((acc, district) => {
        if (district.total_workers != null) {
          acc.total += Number(district.total_workers)
        }
        if (district.male_workers != null) {
          acc.male += Number(district.male_workers)
        }
        if (district.female_workers != null) {
          acc.female += Number(district.female_workers)
        }
        if (district.main_workers != null) {
          acc.main += Number(district.main_workers)
        }
        if (district.marginal_workers != null) {
          acc.marginal += Number(district.marginal_workers)
        }
        if (district.non_workers != null) {
          acc.non += Number(district.non_workers)
        }
        return acc
      }, {
        total: 0,
        male: 0,
        female: 0,
        main: 0,
        marginal: 0,
        non: 0
      })
      setTotalWorkers(totals.total)
      setMaleWorkers(totals.male)
      setFemaleWorkers(totals.female)
      setMainWorkers(totals.main)
      setMarginalWorkers(totals.marginal)
      setNonWorkers(totals.non)
    })
    .catch(error => console.error(error))
}, [])
useEffect(() => {
  fetch("http://localhost:5000/api/social-development")
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to fetch social development data")
      }
      return response.json()
    })
    .then(data => {
      const totals = data.reduce((acc, district) => {
        if (district.literate_population != null) {
          acc.literate += Number(district.literate_population)
        }
        if (district.illiterate_population != null) {
          acc.illiterate += Number(district.illiterate_population)
        }
        if (district.total_population != null) {
          acc.population += Number(district.total_population)
        }
        return acc
      }, {
        literate: 0,
        illiterate: 0,
        population: 0
      })

      const rate = (totals.literate / totals.population) * 100

      setLiteracyRate(rate)
      setLiteratePopulation(totals.literate)
      setIlliteratePopulation(totals.illiterate)
    })
    .catch(error => console.error(error))
}, [])

useEffect(() => {
  fetch("http://localhost:5000/api/districts")
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to fetch districts")
      }
      return response.json()
    })
    .then(data => {
      setDistricts(data)
    })
    .catch(error => console.error(error))
}, [])

const selectedDistrictData = demographicData.find(
  (district) => district.district_code === Number(selectedDistrict)
)

const selectedVillageData = villages.find(
  (village) => village.village_code === Number(selectedVillage)
)

const activeDemographicData = selectedVillage
  ? villageDemographicData
  : selectedSubdistrict
  ? subdistrictDemographicData
  : selectedDistrictData

useEffect(() => {

  if (!selectedDistrict) {
  return
}

  fetch(`http://localhost:5000/api/subdistricts?district_code=${selectedDistrict}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to fetch subdistricts")
      }
      return response.json()
    })
    .then(data => {
  setSubdistricts(data)
})
    .catch(error => console.error(error))

}, [selectedDistrict])

// 1. Fetch villages
useEffect(() => {
  if (!selectedSubdistrict) {
  return
}

  fetch(`http://localhost:5000/api/villages?subdistrict_code=${selectedSubdistrict}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to fetch villages")
      }
      return response.json()
    })
    .then(data => {
  setVillages(data)
})

    .catch(error => console.error(error))
}, [selectedSubdistrict])


// 2. Fetch subdistrict demographics
useEffect(() => {

  if (!selectedSubdistrict) return

  fetch(`http://localhost:5000/api/subdistrict-demographics?subdistrict_code=${selectedSubdistrict}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to fetch subdistrict demographics")
      }
      return response.json()
    })
    .then(data => {
      setSubdistrictDemographicData(data[0] || null)
    })
    .catch(error => console.error(error))
}, [selectedSubdistrict])


// 3. Fetch village demographics
useEffect(() => {

  if (!selectedVillage) return

  fetch(`http://localhost:5000/api/village-demographics?village_code=${selectedVillage}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to fetch village demographics")
      }
      return response.json()
    })
    .then(data => {
      setVillageDemographicData(data[0] || null)
    })
    .catch(error => console.error(error))
}, [selectedVillage])

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>Village360</h2>
        <nav>

<button
  className={activePage === "Overview" ? "active" : ""}
  onClick={() => setActivePage("Overview")}
>
  Overview
</button>

<button
  className={activePage === "Demographics" ? "active" : ""}
  onClick={() => setActivePage("Demographics")}
>
  Demographics
</button>

<button
  className={activePage === "Workforce" ? "active" : ""}
  onClick={() => setActivePage("Workforce")}
>
  Workforce
</button>

<button
  className={activePage === "Social Development" ? "active" : ""}
  onClick={() => setActivePage("Social Development")}
>
  Social Development
</button>

<button
  className={activePage === "District Details" ? "active" : ""}
  onClick={() => setActivePage("District Details")}
>
  District Details
</button>

</nav>
      </aside>

      <main className="main-content">
        <header>
          <h1>
  {activePage === "Overview"
    ? "Telangana Village Intelligence"
    : activePage === "Demographics"
    ? "Population & Demographic Analysis"
    : activePage === "Workforce"
    ? "Village Workforce Analysis"
    : activePage === "Social Development"
    ? "Social Development Indicators"
    : "District & Village Intelligence"}
</h1>
          <p>
  {activePage === "Overview"
  ? "Village-level Census Analysis | 2011"
  : activePage === "Demographics"
  ? "Population, Gender & Social Group Distribution"
  : activePage === "Workforce"
  ? "Worker Participation & Employment Analysis"
  : activePage === "Social Development"
  ? "Literacy & Educational Development Indicators"
  : "Explore Population Statistics Across Districts, Subdistricts & Villages"}
</p>
        </header>
{activePage === "Overview" && (
  <>
    <div className="section-heading">
      <h2>State Overview</h2>
      <p>Key population, demographic and workforce indicators</p>
    </div>

    <section className="kpi-container">
          <div className="kpi-card">
            <h3>Total Population</h3>
            <p>{population.toLocaleString("en-IN")}</p>
          </div>

          <div className="kpi-card">
            <h3>Total Villages</h3>
            <p>{totalVillages.toLocaleString("en-IN")}</p>
          </div>

          <div className="kpi-card">
            <h3>Male Population</h3>
            <p>{malePopulation.toLocaleString("en-IN")}</p>
          </div>

          <div className="kpi-card">
            <h3>Female Population</h3>
            <p>{femalePopulation.toLocaleString("en-IN")}</p>
          </div>

          <div className="kpi-card">
            <h3>Child Population</h3>
            <p>{childPopulation.toLocaleString("en-IN")}</p>
          </div>

          <div className="kpi-card">
            <h3>SC Population</h3>
            <p>{scPopulation.toLocaleString("en-IN")}</p>
          </div>

          <div className="kpi-card">
            <h3>ST Population</h3>
            <p>{stPopulation.toLocaleString("en-IN")}</p>
          </div>

          <div className="kpi-card">
            <h3>Total Workers</h3>
            <p>{totalWorkers.toLocaleString("en-IN")}</p>
          </div>

          <div className="kpi-card">
            <h3>Male Workers</h3>
            <p>{maleWorkers.toLocaleString("en-IN")}</p>
          </div>

          <div className="kpi-card">
            <h3>Female Workers</h3>
            <p>{femaleWorkers.toLocaleString("en-IN")}</p>
          </div>

          <div className="kpi-card">
            <h3>Main Workers</h3>
            <p>{mainWorkers.toLocaleString("en-IN")}</p>
          </div>

          <div className="kpi-card">
            <h3>Marginal Workers</h3>
            <p>{marginalWorkers.toLocaleString("en-IN")}</p>
          </div>

          <div className="kpi-card">
            <h3>Non Workers</h3>
            <p>{nonWorkers.toLocaleString("en-IN")}</p>
          </div>

            </section>
            <PopulationChart />
            <PopulationCompositionChart />
            <SocialGroupChart />
  </>
)}

{activePage === "Demographics" && (
  <>
    <div className="section-heading">
      <h2>Population & Demographics</h2>
      <p>Gender, child population and social group distribution</p>
    </div>

  <section className="kpi-container">
    <div className="kpi-card">
      <h3>Male Population</h3>
      <p>{malePopulation.toLocaleString("en-IN")}</p>
    </div>

    <div className="kpi-card">
      <h3>Female Population</h3>
      <p>{femalePopulation.toLocaleString("en-IN")}</p>
    </div>

    <div className="kpi-card">
      <h3>Child Population</h3>
      <p>{childPopulation.toLocaleString("en-IN")}</p>
    </div>

    <div className="kpi-card">
      <h3>SC Population</h3>
      <p>{scPopulation.toLocaleString("en-IN")}</p>
    </div>

    <div className="kpi-card">
      <h3>ST Population</h3>
      <p>{stPopulation.toLocaleString("en-IN")}</p>
    </div>
  </section>
  </>
)}

{activePage === "Workforce" && (
  <>
    <div className="section-heading">
      <h2>Workforce Analysis</h2>
      <p>Worker participation, gender distribution and employment categories</p>
    </div>
  <section className="kpi-container">
    <div className="kpi-card">
      <h3>Total Workers</h3>
      <p>{totalWorkers.toLocaleString("en-IN")}</p>
    </div>

    <div className="kpi-card">
      <h3>Male Workers</h3>
      <p>{maleWorkers.toLocaleString("en-IN")}</p>
    </div>

    <div className="kpi-card">
      <h3>Female Workers</h3>
      <p>{femaleWorkers.toLocaleString("en-IN")}</p>
    </div>

    <div className="kpi-card">
      <h3>Main Workers</h3>
      <p>{mainWorkers.toLocaleString("en-IN")}</p>
    </div>

    <div className="kpi-card">
      <h3>Marginal Workers</h3>
      <p>{marginalWorkers.toLocaleString("en-IN")}</p>
    </div>

    <div className="kpi-card">
      <h3>Non Workers</h3>
      <p>{nonWorkers.toLocaleString("en-IN")}</p>
    </div>
  </section>

<section className="charts-grid workforce-charts-grid">
  <WorkforceChart />
  <GenderWorkforceChart />
</section>
  </>
)}

{activePage === "Social Development" && (
  <>
    <div className="section-heading">
      <h2>Social Development</h2>
      <p>Literacy levels and educational development indicators</p>
    </div>
  <section className="kpi-container">

    <div className="kpi-card">
    <h3>Literate Population Share</h3>
      <p>{literacyRate.toFixed(2)}%</p>
    </div>

    <div className="kpi-card">
  <h3>Literate Population</h3>
  <p>{literatePopulation.toLocaleString("en-IN")}</p>
</div>

<div className="kpi-card">
  <h3>Illiterate Population</h3>
  <p>{illiteratePopulation.toLocaleString("en-IN")}</p>
</div>
  </section>

<section className="charts-grid">
  <LiteracyChart />
  <DistrictLiteracyChart />
  <DistrictLiteracyRateChart />
</section>
</>

)}
{activeDemographicData && (
  <div className="section-heading">
    <h2>
      {selectedVillage
        ? "Village Statistics"
        : selectedSubdistrict
        ? "Subdistrict Statistics"
        : "District Statistics"}
    </h2>
  </div>
)}
{activePage === "District Details" && (
  <>
    <div className="section-heading">
      <h2>District Details</h2>
      <p>District-wise Intelligence</p>
    </div>

<div className="district-filter">
  <div className="district-filter-controls">

  <div className="district-level-filter">
    <label>Select District:</label>

    <select
    value={selectedDistrict}
onChange={(e) => {
  setSelectedDistrict(e.target.value)

  setSelectedSubdistrict("")
  setSubdistricts([])
  setSelectedVillage("")
  setVillages([])

  setSubdistrictDemographicData(null)
  setVillageDemographicData(null)
}}  >
    <option value="">Choose a district</option>

    {districts.map((district) => (
      <option
        key={district.district_code}
        value={district.district_code}
      >
        {district.district_name_en}
      </option>
    ))}
  </select>
 </div>

  {selectedDistrict && (
  <div className="subdistrict-filter">
    <label>Select Subdistrict:</label>

    <select
      value={selectedSubdistrict}
onChange={(e) => {
  setSelectedSubdistrict(e.target.value)

  setSelectedVillage("")
  setVillages([])

  setSubdistrictDemographicData(null)
  setVillageDemographicData(null)
}}    >
      <option value="">Choose a subdistrict</option>

      {subdistricts.map((subdistrict) => (
        <option
          key={subdistrict.subdistrict_code}
          value={subdistrict.subdistrict_code}
        >
          {subdistrict.subdistrict_name_en}
        </option>
      ))}
    </select>
  </div>
  )}

  {selectedSubdistrict && (
  <div className="village-filter">
    <label>Select Village:</label>

    <select
      value={selectedVillage}
onChange={(e) => {
  setSelectedVillage(e.target.value)
  setVillageDemographicData(null)
}}    >
      <option value="">Choose a village</option>

      {villages.map((village) => (
        <option
          key={village.village_code}
          value={village.village_code}
        >
          {village.village_name_en}
        </option>
      ))}
    </select>
  </div>
)}
</div>

{selectedVillageData && (
  <div className="selected-village-card">
    <h3>Selected Village Information</h3>

    <p>
      <strong>Village Name:</strong>{" "}
      {selectedVillageData.village_name_en}
    </p>

    <p>
      <strong>Village Code:</strong>{" "}
      {selectedVillageData.village_code}
    </p>

    <p>
      <strong>Subdistrict Code:</strong>{" "}
      {selectedVillageData.subdistrict_code}
    </p>

    <p>
      <strong>District Code:</strong>{" "}
      {selectedVillageData.district_code}
    </p>
  </div>
)}

  {activeDemographicData && (
  <section className="kpi-container">

    <div className="kpi-card">
      <h3>Total Population</h3>
      <p> {activeDemographicData.male_population != null
        ? Number(activeDemographicData.total_population).toLocaleString("en-IN")
        : "N/A"}
      </p>
    </div>

    <div className="kpi-card">
      <h3>Male Population</h3>
     <p> {activeDemographicData.male_population != null
  ? Number(activeDemographicData.male_population).toLocaleString("en-IN")
  : "N/A"}</p>
</div>

<div className="kpi-card">
      <h3>Female Population</h3>
     <p> {activeDemographicData.female_population != null
  ? Number(activeDemographicData.female_population).toLocaleString("en-IN")
  : "N/A"}</p>
</div>

<div className="kpi-card">
      <h3>Child Population</h3>
     <p> {activeDemographicData.child_population != null
  ? Number(activeDemographicData.child_population).toLocaleString("en-IN")
  : "N/A"}</p>
</div>

<div className="kpi-card">
      <h3>SC Population</h3>
     <p> {activeDemographicData.sc_population != null
  ? Number(activeDemographicData.sc_population).toLocaleString("en-IN")
  : "N/A"}</p>
</div>

<div className="kpi-card">
      <h3>ST Population</h3>
     <p> {activeDemographicData.st_population != null
  ? Number(activeDemographicData.st_population).toLocaleString("en-IN")
  : "N/A"}</p>
</div>
  </section>
)}
</div>
</>
)}
      </main>
    </div>
  )
}
export default App
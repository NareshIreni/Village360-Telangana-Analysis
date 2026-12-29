# Village360 – Telangana Village Intelligence & Development Analysis

## About the Project

Village360 is an end-to-end data analytics and full-stack development project I developed to explore village-level demographics, social composition, literacy and workforce patterns across Telangana.

I brought together two different sources of information: Census 2011 data and the Local Government Directory (LGD). The main challenge was preparing these datasets, matching village records and making the resulting data useful for analysis.

I used Python for data preparation and exploration, MySQL and SQL for database management and analysis, Power BI for interactive reporting, and Node.js, Express.js and React.js to develop a full-stack web application.

The project covers the complete process, from raw data preparation and analytical investigation to interactive dashboards and API-driven web application development.

## What I wanted to explore

Through this project, I focused on questions such as:

- How is the population distributed across Telangana's districts?
- What is the distribution of male and female populations?
- How do child population, SC and ST populations vary?
- What do the literacy figures tell us about rural communities?
- How are workers distributed between main and marginal work?
- How do demographic and workforce indicators differ across districts and sub-districts?

## Data Sources

I worked with two primary datasets:

**Census of India 2011**
- Village-level population data
- Male and female population
- Child population
- Scheduled Caste and Scheduled Tribe population
- Literacy statistics
- Main, marginal and non-worker statistics

**Local Government Directory (LGD)**
- District information
- Sub-district information
- Village directory
- Administrative codes and mappings

The two sources were prepared and integrated using village-level identifiers.

## Tools I Used

| Technology | How I used it |
|---|---|
| Python | Data preparation, cleaning and analysis |
| Pandas | Data manipulation and transformation |
| Matplotlib | Exploratory data visualization |
| MySQL | Database creation and data storage |
| SQL | Data validation and analytical queries |
| Power BI | Dashboard development |
| DAX | Measures, KPIs and dynamic titles |
| Jupyter Notebook | Python development |
| Node.js | Backend runtime environment |
| Express.js | REST API development |
| React.js | Frontend development |
| JavaScript | Frontend application logic |
| Recharts | Interactive charts and visualizations |
| CSS | Dashboard styling and responsive design |
| npm | Package and dependency management |

## Project Process

### 1. Data Preparation and Analysis – Python

I started by inspecting the Census and LGD datasets to understand their structure and identify data quality issues.

The preparation work included:
- Checking missing values and duplicate records.
- Cleaning and standardizing administrative codes.
- Creating demographic indicators such as sex ratio and literacy rate.
- Exploring population, literacy and workforce distributions.
- Matching Census village records with the LGD village directory.
- Preparing the integrated dataset for MySQL.

The final integrated dataset contains 11,450 LGD village records and 109 columns.

### 2. Database Development and SQL Analysis – MySQL

After preparing the datasets, I created a MySQL database called `village360`.

I organized the data into four tables:

- `lgd_districts`
- `lgd_subdistricts`
- `lgd_villages`
- `census_village_data`

I then worked on database validation and analytical queries.

Some of the checks I performed included:
- Primary key uniqueness and missing values.
- District, sub-district and village relationships.
- Census-to-LGD matching status.
- Population and demographic arithmetic checks.
- Workforce consistency checks.

I completed 18 validation checks and developed 10 analytical SQL queries for district-level analysis.

### 3. Dashboard Development – Power BI

Once the database analysis was complete, I connected MySQL to Power BI and developed a five-page interactive report.

The report is organized into the following sections:

**01 – Overview**

Provides an overall picture of the matched rural population, village coverage and district-level population distribution.

**02 – Demographics**

Explores gender distribution, child population, SC/ST population and literacy.

**03 – Workforce**

Looks at workers and non-workers, main and marginal workers, and workforce distribution by gender.

**04 – Social Development**

Focuses on literacy, SC/ST population shares and sex ratio.

**05 – District Details**

Allows users to explore individual districts through sub-district-level charts and interactive filters.

I also added district and sub-district slicers, dynamic report titles, KPI cards and navigation buttons to make the report easier to explore.

### 4. Full-Stack Web Application Development – Node.js and React

To make the analysis accessible through a web application, I extended Village360 into a full-stack project.

**Backend – Node.js, Express.js and MySQL**

I developed REST APIs using Node.js and Express.js and connected the backend to the Village360 MySQL database.

The APIs retrieve:
- District information and population statistics.
- Demographic, workforce and social development indicators.
- Sub-district and village information.
- Demographic statistics for selected sub-districts and villages.

**Frontend – React.js**

I developed an interactive dashboard using React.js, JavaScript, CSS and Recharts.

The web application includes:
- Overview, Demographics, Workforce and Social Development pages.
- Interactive KPI cards and charts.
- District, sub-district and village selection through cascading dropdowns.
- Dynamic demographic statistics based on the selected location.
- A village information card displaying the selected village's details.

This full-stack extension allows users to explore the village-level data through an interactive web interface, in addition to the Power BI report.

## Some Results from the Analysis

The final integrated dataset produced the following figures:

| Indicator | Result |
|---|---:|
| Total LGD villages | 11,450 |
| Census-matched villages | 10,434 |
| Unmatched villages | 1,016 |
| Census matching rate | 91.13% |
| Matched Census population | 21,395,009 |
| Male population | 10,704,993 |
| Female population | 10,690,016 |
| Child population | 2,369,374 |
| SC population | 4,072,243 |
| ST population | 2,830,039 |
| Total workers | 11,328,269 |
| Sex ratio | 998.60 |

A few observations from the analysis:

- Nalgonda recorded the highest matched rural population among the analyzed districts.
- The overall sex ratio was approximately 999 females per 1,000 males.
- Children accounted for approximately 11.07% of the matched population.
- The worker-to-population ratio was approximately 52.95%.

These figures are based on the matched rural Census records used in this project.

## Power BI Dashboard

I created five report pages to present the findings.

Dashboard screenshots are available in the `screenshots` folder.

| Page | Focus |
|---|---|
| 01 | Overview |
| 02 | Demographics |
| 03 | Workforce |
| 04 | Social Development |
| 05 | District Details |

The complete Power BI report is available at `powerBI/Village360_Telangana_Analysis.pbix`.

### Dashboard Preview

#### 01 – Overview
![Overview Dashboard](screenshots/01_Overview.png)

#### 02 – Demographics
![Demographics Dashboard](screenshots/02_Demographics.png)

#### 03 – Workforce
![Workforce Dashboard](screenshots/03_Workforce.png)

#### 04 – Social Development
![Social Development Dashboard](screenshots/04_Social_Development.png)

#### 05 – District Details
![District Details Dashboard](screenshots/05_District_Details.png)

## Repository Structure

```text
Village360-Telangana-Analysis/
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── DistrictLiteracyChart.jsx
│   │   │   ├── DistrictLiteracyRateChart.jsx
│   │   │   ├── GenderWorkforceChart.jsx
│   │   │   ├── LiteracyChart.jsx
│   │   │   ├── PopulationChart.jsx
│   │   │   ├── PopulationCompositionChart.jsx
│   │   │   ├── SocialGroupChart.jsx
│   │   │   └── WorkforceChart.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── data/
├── documentation/
├── powerBI/
├── python/
├── screenshots/
├── sql/
│
├── .gitignore
└── README.md
```

*Note: Dependency folders such as `node_modules` and local environment configuration files are excluded from the repository.*

## Important Notes About the Data

One important aspect of this project is the Census-to-LGD matching process.

Out of 11,450 LGD village records, 10,434 were matched with the selected rural Census 2011 records. The remaining 1,016 records did not have a matching record in this Census extract.

These unmatched records should not automatically be interpreted as missing rural villages. Some may have urban classifications or unavailable Census codes.

The population figure of 21,395,009 represents only the matched rural Census population in this analysis. It should not be interpreted as the complete population of present-day Telangana.

The Census data also reflects historical administrative boundaries and classifications.

## Running the Project

Follow these steps to set up and run Village360 locally.

### Prerequisites

Install the following software:

- Python and Jupyter Notebook
- MySQL Server and MySQL Workbench
- Node.js and npm
- Power BI Desktop
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/NareshIreni/Village360-Telangana-Analysis.git
cd Village360-Telangana-Analysis
```
### 2. Data Preparation – Python

1. Install Python and Jupyter Notebook.
2. Install the required Python libraries:

   ```bash
   python -m pip install pandas numpy matplotlib openpyxl jupyter
   ```

3. Obtain the original Census 2011 and LGD source datasets.
4. Open the following notebooks from the `python` folder:
   - `Village360_Data_Cleaning.ipynb`
   - `Village360_Python_Data_Preparation_and_EDA.ipynb`
5. Update the dataset file paths according to your local environment.
6. Run the notebook cells sequentially.

The original large Census workbook and source datasets are not included in this repository.

### 3. Database Setup – MySQL

1. Install MySQL Server and MySQL Workbench.
2. Create a database named `village360`.
3. Create the following four tables using the database schemas:

   - `lgd_districts`
   - `lgd_subdistricts`
   - `lgd_villages`
   - `census_village_data`

4. Import the prepared CSV files from `data/processed` into their corresponding tables:

   | MySQL Table | CSV File |
   |---|---|
   | `lgd_districts` | `LGD_Districts_Cleaned.csv` |
   | `lgd_subdistricts` | `LGD_SubDistricts_Cleaned.csv` |
   | `lgd_villages` | `LGD_Villages_Cleaned.csv` |
   | `census_village_data` | `Census_Village_SQL_Ready.csv` |

5. During import, map CSV columns to the corresponding MySQL table columns. Some LGD CSV files contain additional fields that are not required in the database tables.

6. Execute the SQL scripts in the `sql` folder:

   - `01_data_validation.sql` – performs database validation checks.
   - `02_data_analysis.sql` – contains analytical queries for exploring village-level and district-level data.

The database contains LGD administrative information and Census 2011 demographic, social, literacy and workforce data.

### 4. Backend Setup – Node.js and Express

Make sure MySQL Server is running and the `village360` database has been created and populated.

Open a terminal and navigate to the backend folder:

```bash
cd backend
npm install
```

Create your local environment configuration:

```powershell
Copy-Item .env.example .env
```

Open the `.env` file and update the database credentials according to your local MySQL configuration.

Start the backend server:

```bash
node server.js
```

The backend runs at:

`http://localhost:5000`

**Note:** The `.env` file contains local database credentials and is excluded from GitHub. Use `.env.example` as a template.

### 5. Frontend Setup – React and Vite

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
npm install
npm run dev
```

Open the local development URL displayed by Vite, normally:

`http://localhost:5173`

The React application communicates with the Express backend to retrieve data from MySQL.

### 6. Power BI Dashboard

1. Open the Power BI report (`.pbix`) available in the `powerBI` folder.
2. If prompted, configure the MySQL database connection using your local database credentials.
3. Refresh the data if required to load the latest database information.

### Additional Notes

- Local database credentials are stored in `.env` and are not committed to GitHub.
- Use `.env.example` as a reference for the required environment variables.
- Original source datasets and large raw files must be obtained separately.
- Backend and frontend dependencies are installed independently using npm.

## About Me

**Naresh Ireni**

MCA Graduate | Aspiring Data Analyst

I am interested in working with data, finding patterns and turning raw information into meaningful insights.

This project gave me practical experience with Python, SQL, MySQL and Power BI, along with backend API development using Node.js and Express.js and frontend development using React.js. It strengthened my understanding of data preparation, database management, analytical reporting and building interactive data-driven applications.

**GitHub:** [NareshIreni](https://github.com/NareshIreni)
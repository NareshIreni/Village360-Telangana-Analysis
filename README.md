# Village360 – Telangana Village Intelligence & Development Analysis

## About the Project

Village360 is a data analytics project I developed to explore village-level demographics, social composition, literacy and workforce patterns across Telangana.

I wanted to bring together two different sources of information: Census 2011 data and the Local Government Directory (LGD). The main challenge was preparing these datasets, matching village records and making the resulting data useful for analysis.

I used Python for data preparation and exploration, MySQL for database management and SQL analysis, and Power BI to build an interactive dashboard.

This project covers the complete process, from working with raw datasets to presenting the final findings through visual reports.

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
| Matplotlib & Seaborn | Exploratory data visualization |
| MySQL | Database creation and data storage |
| SQL | Data validation and analytical queries |
| Power BI | Dashboard development |
| DAX | Measures, KPIs and dynamic titles |
| Jupyter Notebook | Python development |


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

Allows users to explore individual districts through sub-district-level charts and drill-through functionality.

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

Dashboard screenshots are available in the `Screenshots` folder.

| Page | Focus |
|---|---|
| 01 | Overview |
| 02 | Demographics |
| 03 | Workforce |
| 04 | Social Development |
| 05 | District Details |

The complete Power BI report is available in the `Power BI` folder.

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
village360_telangana/
│
├── README.md
│
├── data/
│   ├── raw_data/
│   └── processed/
│
├── python/
│   └── Village360_Python_Data_Preparation_and_EDA.ipynb
│
├── sql/
│   ├── 01_data_validation.sql
│   └── 02_data_analysis.sql
│
├── screenshots/
│   ├── 01_Overview.png
│   ├── 02_Demographics.png
│   ├── 03_Workforce.png
│   ├── 04_Social_Development.png
│   └── 05_District_Details.png
│
└── powerBI/
    └── Village360_Telangana_Analysis.pbix
```

## Important Notes About the Data

One important aspect of this project is the Census-to-LGD matching process.

Out of 11,450 LGD village records, 10,434 were matched with the selected rural Census 2011 records. The remaining 1,016 records did not have a matching record in this Census extract.

These unmatched records should not automatically be interpreted as missing rural villages. Some may have urban classifications or unavailable Census codes.

The population figure of 21,395,009 represents only the matched rural Census population in this analysis. It should not be interpreted as the complete population of present-day Telangana.

The Census data also reflects historical administrative boundaries and classifications.

## Running the Project

To explore or reproduce the work:

1. Download or clone the repository.
2. Install Python and the required libraries.
3. Open the notebook in the `python` folder using Jupyter Notebook.
4. Obtain the original Census and LGD datasets.
5. Update local file paths where necessary.
6. Run the notebook to prepare the datasets.
7. Create the MySQL database and execute the SQL scripts.
8. Connect Power BI to the prepared MySQL database.

The original large Census workbook is not included in the repository because of its file size.

## About Me

**Naresh Ireni**

MCA Graduate | Aspiring Data Analyst

I am interested in working with data, finding patterns and turning raw information into meaningful insights.

This project gave me practical experience with Python, SQL, MySQL and Power BI, particularly in handling large datasets, validating data relationships and developing interactive dashboards.

**GitHub:** [NareshIreni](https://github.com/NareshIreni)
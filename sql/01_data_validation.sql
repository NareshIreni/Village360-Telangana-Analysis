-- ===========================================================
-- PROJECT: VILLAGE360: TELANGANA VILLAGE INTELLIGENCE 
--               & DEVELOPMENT ANALYSIS.
-- ===========================================================

-- PURPOSE: To validate administrative and Census datasets
-- and support demographic and workforce analysis 
-- across Telangana villages.

-- ==========================================================
-- 1. RECORD COUNT VALIDATION
-- ==========================================================

USE village360;

SELECT 
 'lgd_districts' as table_name,
  count(*) as total_records
from lgd_districts
UNION ALL
SELECT 
   'lgd_subdistricts' AS table_name,
    count(*) as total_records
from lgd_subdistricts
UNION ALL
SELECT 
    'lgd_villages' AS table_name,
    count(*) AS total_records
from lgd_villages
UNION ALL
SELECT
     'census_village_data' AS table_name,
      count(*) as total_records
from census_village_data;

-- RESULT: All four tables contain the expected number of records.
-- STATUS: PASSED

-- ===========================================
-- 2. Primary key uniqueness validation
-- ===========================================

SELECT
    district_code,
    COUNT(*) AS row_count
FROM lgd_districts
GROUP BY district_code
HAVING district_code IS NULL OR COUNT(*) > 1;

-- RESULT: No duplicate or NULL district_code values found.
-- STATUS: PASSED

SELECT
    subdistrict_code,
    COUNT(*) AS row_count
FROM lgd_subdistricts
GROUP BY subdistrict_code
HAVING subdistrict_code IS NULL OR COUNT(*) > 1;

-- RESULT: No duplicate or NULL subdistrict_code values found.
-- STATUS: PASSED

SELECT
    village_code,
    COUNT(*) AS row_count
FROM lgd_villages
GROUP BY village_code
HAVING village_code IS NULL OR COUNT(*) > 1;

-- RESULT: No duplicate or NULL village_code values found in lgd_villages.
-- STATUS: PASSED

SELECT
    village_code,
    COUNT(*) AS row_count
FROM census_village_data
GROUP BY village_code
HAVING village_code IS NULL OR COUNT(*) > 1;

-- RESULT: No duplicate or NULL village_code values found
-- in census_village_data.
-- STATUS: PASSED

-- ========================================
-- 3. Foreign key relationships
-- ========================================
SELECT
    s.subdistrict_code,
    s.subdistrict_name_en,
    s.district_code
FROM lgd_subdistricts AS s
LEFT JOIN lgd_districts AS d
    ON s.district_code = d.district_code
WHERE d.district_code IS NULL;

-- RESULT: No subdistricts without a matching district were found.
-- STATUS: PASSED

select
v.village_code,
v.village_name_en,
v.subdistrict_code
from lgd_villages as v
left join lgd_subdistricts as s
on v.subdistrict_code = s.subdistrict_code
where s.subdistrict_code is null

-- RESULT: No villages without a matching subdistrict were found.
-- STATUS: PASSED
--

SELECT
v.village_code,
v.village_name_en,
v.district_code
from lgd_villages as v
left join lgd_districts as d
on v.district_code = d.district_code
where d.district_code is null

-- RESULT: No villages without a matching district were found.
-- STATUS: PASSED

select
v.village_code,
v.village_name_en,
v.district_code
from lgd_villages as v
inner join lgd_subdistricts as s
on v.subdistrict_code = s.subdistrict_code
where v.district_code <> s.district_code

-- RESULT: No village and parent subdistrict district-code mismatches found.
-- STATUS: PASSED

-- ===========================================================
-- 4. CENSUS DATA VALIDATION
-- ===========================================================

SELECT
    c.village_code
FROM census_village_data AS c
LEFT JOIN lgd_villages AS v
    ON c.village_code = v.village_code
WHERE v.village_code IS NULL;

-- RESULT: No Census records without a matching LGD village were found.
-- STATUS: PASSED

SELECT
    census_match_status,
    COUNT(*) AS total_records
FROM census_village_data
GROUP BY census_match_status;

-- RESULT: 10,434 matched records and 1,016 unmatched records.
-- STATUS: PASSED
-- NOTE: Unmatched Census records retain NULL demographic values.

SELECT
    total_population,
    male_population,
    female_population,
    male_population + female_population as calculated_population
FROM census_village_data
WHERE
    total_population <> (male_population+female_population)
    AND total_population IS NOT NULL;
    
-- RESULT: No population inconsistencies found.
-- STATUS: PASSED
-- VALIDATION: Male population + Female population = Total population.

SELECT
    total_workers,
    main_workers,
    marginal_workers,
    main_workers + marginal_workers as calculated_tot_workers
FROM census_village_data
WHERE
    total_workers <> (main_workers+marginal_workers)
    AND total_workers IS NOT NULL;
    
-- RESULT: No worker population inconsistencies found.
-- STATUS: PASSED
-- VALIDATION: Main workers + Marginal workers = Total workers.

SELECT
    total_workers,
    male_workers,
    female_workers,
    male_workers + female_workers as calculated_workers
FROM census_village_data
WHERE
    total_workers <> (male_workers+female_workers)
    AND total_workers IS not NULL;
    
-- RESULT: No male-female worker population inconsistencies found.
-- STATUS: PASSED
-- VALIDATION: Male workers + Female workers = Total workers.

SELECT
    sc_population,
    st_population,
    total_population,
    sc_population + st_population as calculated_scst_population
FROM census_village_data
WHERE
     (sc_population+st_population) > total_population
    AND total_population IS not NULL;
    
-- RESULT: No SC + ST population boundary violations found.
-- STATUS: PASSED

SELECT
    literate_population,
    illiterate_population,
    total_population,
    literate_population + illiterate_population as calculated_lit_and_illit_population
FROM census_village_data
WHERE
      total_population<>(literate_population+illiterate_population) 
    AND total_population IS not NULL;

-- RESULT: No literacy population inconsistencies found.
-- STATUS: PASSED
-- VALIDATION: Literate population + Illiterate population = Total population.

SELECT
    male_literate,
    female_literate,
    literate_population,
    male_literate + female_literate as calculated_lit_population
FROM census_village_data
WHERE
      literate_population<>(male_literate+female_literate) 
    AND literate_population IS not NULL;
    
-- RESULT: No male-female literacy population inconsistencies found.
-- STATUS: PASSED
-- VALIDATION: Male literates + Female literates = Total literates.

SELECT
    total_workers,
    non_workers,
    total_population,
    total_workers + non_workers as calculated_workers_population
FROM census_village_data
WHERE
      total_population<>(total_workers+non_workers) 
    AND total_population IS not NULL;

-- RESULT: No worker/non-worker population inconsistencies found.
-- STATUS: PASSED
-- VALIDATION: Total workers + Non-workers = Total population.
-- ===========================================================
-- PROJECT: VILLAGE360: TELANGANA VILLAGE INTELLIGENCE 
--               & DEVELOPMENT ANALYSIS.
-- ===========================================================

-- PURPOSE: To analyze administrative and Census datasets
-- and support demographic and workforce analysis 
-- across Telangana villages.

-- ===========================================================
-- 1. DISTRICT-WISE POPULATION AND VILLAGE COUNT
-- ===========================================================

USE village360;

SELECT
  dist.district_name_en,
  COUNT(vill.village_code) AS village_count,
  SUM(census.total_population) AS total_population
FROM lgd_districts AS dist
JOIN lgd_villages AS vill
  ON dist.district_code = vill.district_code
JOIN census_village_data AS census
    ON vill.village_code = census.village_code
WHERE census.total_population IS NOT NULL
GROUP BY
  dist.district_code,
  dist.district_name_en
  ORDER BY total_population DESC;
  
-- INSIGHT:
-- Nalgonda has the highest matched rural village population.
-- Medchal Malkajgiri has the lowest.

-- ===========================================================
-- 2. AVERAGE VILLAGE POPULATION BY DISTRICT
-- ===========================================================

SELECT
  dist.district_name_en,
  COUNT(vill.village_code) AS village_count,
  AVG(census.total_population) as avg_village_population,
  SUM(census.total_population) AS total_population
FROM lgd_districts AS dist
JOIN lgd_villages AS vill
  ON dist.district_code = vill.district_code
JOIN census_village_data AS census
    ON vill.village_code = census.village_code
WHERE census.total_population IS NOT NULL
GROUP BY
  dist.district_code,
  dist.district_name_en
  ORDER BY avg_village_population DESC;
  
-- INSIGHT:
-- Karimnagar has the highest average village population,
-- while Mulugu has the lowest among the analyzed districts.

-- ===========================================================
-- 3. DISTRICT-WISE SC POPULATION SHARE
-- ===========================================================
SELECT
  dist.district_name_en,
  SUM(census.sc_population) AS tot_sc_population,
  SUM(census.total_population) AS total_population,
SUM(census.sc_population) * 100.0 / NULLIF(SUM(census.total_population), 0) AS sc_population_pct 
FROM lgd_districts AS dist
JOIN lgd_villages AS vill
  ON dist.district_code = vill.district_code
JOIN census_village_data AS census
    ON vill.village_code = census.village_code
WHERE census.total_population IS NOT NULL
GROUP BY
  dist.district_code,
  dist.district_name_en
  ORDER BY sc_population_pct DESC;
  
-- INSIGHT:
-- Mancherial has the highest SC population share,
-- while Bhadradri Kothagudem has the lowest.

-- ===========================================================
-- 4. DISTRICT-WISE ST POPULATION SHARE
-- ===========================================================

select
dist.district_name_en,
sum(census.st_population) as tot_st_population,
sum(census.total_population) as total_population,
sum(census.st_population) * 100.0 / NULLIF(SUM(census.total_population), 0) as st_population_pct
FROM lgd_districts AS dist
JOIN lgd_villages AS vill
  ON dist.district_code = vill.district_code
JOIN census_village_data AS census
    ON vill.village_code = census.village_code
WHERE census.total_population IS NOT NULL
GROUP BY
  dist.district_code,
  dist.district_name_en
  ORDER BY st_population_pct DESC;

-- INSIGHT:
-- Bhadradri Kothagudem has the highest ST population share,
-- while Karimnagar has the lowest.

-- ===========================================================
-- 5. DISTRICT-WISE LITERACY RATE
-- ===========================================================

SELECT
dist.district_name_en,
sum(census.literate_population) as tot_lit_population,
sum(census.total_population) as total_population,
sum(census.literate_population) * 100.0 / NULLIF(SUM(census.total_population), 0) as literate_population_pct
FROM lgd_districts AS dist
JOIN lgd_villages AS vill
  ON dist.district_code = vill.district_code
JOIN census_village_data AS census
    ON vill.village_code = census.village_code
WHERE census.total_population IS NOT NULL
GROUP BY
  dist.district_code,
  dist.district_name_en
  ORDER BY literate_population_pct DESC;

-- INSIGHT:
-- Medchal Malkajgiri has the highest literacy rate,
-- while Jogulamba Gadwal has the lowest.

-- ===========================================================
-- 6. DISTRICT-WISE CHILD POPULATION SHARE (0–6 YEARS)
-- ===========================================================
select
dist.district_name_en,
sum(census.child_population) as tot_child_population,
sum(census.total_population) as total_population,
sum(census.child_population) * 100.0 / NULLIF(SUM(census.total_population), 0) as child_population_pct
FROM lgd_districts AS dist
JOIN lgd_villages AS vill
  ON dist.district_code = vill.district_code
JOIN census_village_data AS census
    ON vill.village_code = census.village_code
WHERE census.total_population IS NOT NULL
GROUP BY
  dist.district_code,
  dist.district_name_en
  ORDER BY child_population_pct DESC;

-- INSIGHT:
-- Jogulamba Gadwal has the highest 0–6 age-group population share,
-- while Karimnagar has the lowest.

-- ===========================================================
-- 7. DISTRICT-WISE SEX RATIO
-- ===========================================================
select
dist.district_name_en,
sum(census.female_population) as tot_female_population,
sum(census.male_population) as tot_male_population,
sum(census.total_population) as total_population,
sum(census.female_population) * 1000.0 / NULLIF(SUM(census.male_population), 0) as sex_ratio_by_dist
FROM lgd_districts AS dist
JOIN lgd_villages AS vill
  ON dist.district_code = vill.district_code
JOIN census_village_data AS census
    ON vill.village_code = census.village_code
WHERE census.total_population IS NOT NULL
GROUP BY
  dist.district_code,
  dist.district_name_en
  ORDER BY sex_ratio_by_dist DESC;
  
-- INSIGHT:
-- Nirmal has the highest sex ratio,
-- while Medchal Malkajgiri has the lowest.

-- ===========================================================
-- 8. DISTRICT-WISE WORKER-TO-POPULATION RATIO
-- ===========================================================
select
dist.district_name_en,
sum(census.total_workers) as tot_working_population,
sum(census.total_population) as total_population,
sum(census.total_workers) * 100.0 / NULLIF(SUM(census.total_population), 0) as worker_population_by_dist
FROM lgd_districts AS dist
JOIN lgd_villages AS vill
  ON dist.district_code = vill.district_code
JOIN census_village_data AS census
    ON vill.village_code = census.village_code
WHERE census.total_population IS NOT NULL
GROUP BY
  dist.district_code,
  dist.district_name_en
  ORDER BY worker_population_by_dist DESC;

-- INSIGHT:
-- Jagitial has the highest worker-to-population ratio,
-- while Medchal Malkajgiri has the lowest.

-- ===========================================================
-- 9. DISTRICT-WISE MAIN VS. MARGINAL WORKER SHARE
-- ===========================================================
  select
dist.district_name_en,
sum(census.total_workers) as tot_working_population,
sum(census.total_population) as total_population,
sum(census.main_workers) as total_main_workers,
sum(census.marginal_workers) as total_marginal_workers,
SUM(census.main_workers) * 100.0
/ NULLIF(SUM(census.total_workers), 0)
AS main_worker_share_pct,
SUM(census.marginal_workers) * 100.0
/ NULLIF(SUM(census.total_workers), 0)
AS marginal_worker_share_pct
FROM lgd_districts AS dist
JOIN lgd_villages AS vill
  ON dist.district_code = vill.district_code
JOIN census_village_data AS census
    ON vill.village_code = census.village_code
WHERE census.total_population IS NOT NULL
GROUP BY
  dist.district_code,
  dist.district_name_en
  ORDER BY main_worker_share_pct DESC;
  
-- INSIGHT:
-- Jogulamba Gadwal has the highest main worker share.
-- Kumuram Bheem Asifabad has the highest marginal worker share.

-- ===========================================================
-- 10. DISTRICT-WISE MALE VS. FEMALE
--     WORKER-TO-POPULATION RATIO
-- ===========================================================
select
dist.district_name_en,
sum(census.total_workers) as tot_working_population,
sum(census.total_population) as total_population,
sum(census.male_workers) as total_male_workers,
sum(census.female_workers) as total_female_workers,
SUM(census.male_workers) * 100.0
/ NULLIF(SUM(census.male_population), 0)
AS male_worker_share_pct,
SUM(census.female_workers) * 100.0
/ NULLIF(SUM(census.female_population), 0)
AS female_worker_share_pct
FROM lgd_districts AS dist
JOIN lgd_villages AS vill
  ON dist.district_code = vill.district_code
JOIN census_village_data AS census
    ON vill.village_code = census.village_code
WHERE census.total_population IS NOT NULL
GROUP BY
  dist.district_code,
  dist.district_name_en
  ORDER BY male_worker_share_pct DESC;

-- INSIGHT:
-- Jagitial has the highest female worker-to-population ratio.
-- Medchal Malkajgiri has the lowest.
-- Gender differences in worker-to-population ratios
-- vary considerably across districts.
  
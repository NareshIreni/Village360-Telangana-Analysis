const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
const connection = require("./db");

const PORT = 5000;

// Test MySQL connection
connection.connect((err) => {
    if (err) {
        console.error("MySQL connection failed:", err);
    } else {
        console.log("MySQL connected successfully");
    }
});

// Welcome API
app.get("/api", (req, res) => {
    res.json({
        message: "Welcome to Village360 API",
        status: "success"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Village360 backend running on port ${PORT}`);
});

app.get("/api/districts", (req, res) => {

    connection.query(
        "SELECT district_code, district_name_en, district_name_local FROM lgd_districts",
        (err, results) => {
if (err){
            res.status(500).json({
error: err.message });

} else {
res.json(results);
}
});
        });

app.get("/api/population", (req, res) => {
    connection.query(
        `
        SELECT
            d.district_code,
            d.district_name_en,
            SUM(c.total_population) AS total_population,
            SUM(c.male_population) AS male_population,
            SUM(c.female_population) AS female_population,
            SUM(c.child_population) AS child_population,
            SUM(c.sc_population) AS sc_population,
            SUM(c.st_population) AS st_population
        FROM census_village_data c
        JOIN lgd_villages v
            ON c.village_code = v.village_code
        JOIN lgd_districts d
            ON v.district_code = d.district_code
        GROUP BY
            d.district_code,
            d.district_name_en
        ORDER BY total_population DESC;
        `,
        (err, results) => {
            if (err) {
                res.status(500).json({
                    error: err.message
                });
            } else {
                res.json(results);
            }
        }
    );
});
app.get("/api/demographics", (req, res) => {
connection.query(
`
select
d.district_code,
d.district_name_en,
sum(c.male_population) AS male_population,
sum(c.female_population) AS female_population,
sum(c.child_population) AS child_population,
sum(c.sc_population) AS sc_population,
sum(c.st_population) AS st_population,
sum(c.total_population) AS total_population
FROM census_village_data c
JOIN lgd_villages v
            ON c.village_code = v.village_code
        JOIN lgd_districts d
            ON v.district_code = d.district_code
GROUP BY
            d.district_code,
            d.district_name_en
        ORDER BY total_population DESC;
`,
(err, results) => {
            if (err) {
                res.status(500).json({
                    error: err.message
                });
            } else {
                res.json(results);
            }
        }
    );
});

app.get("/api/subdistrict-demographics", (req, res) => {
    const { subdistrict_code } = req.query;

    if (!subdistrict_code) {
        return res.status(400).json({
            error: "Subdistrict code is required"
        });
    }

    connection.query(
        `
        SELECT
            s.subdistrict_code,
            s.subdistrict_name_en,
            SUM(c.male_population) AS male_population,
            SUM(c.female_population) AS female_population,
            SUM(c.child_population) AS child_population,
            SUM(c.sc_population) AS sc_population,
            SUM(c.st_population) AS st_population,
            SUM(c.total_population) AS total_population
        FROM census_village_data c
        JOIN lgd_villages v
            ON c.village_code = v.village_code
        JOIN lgd_subdistricts s
            ON v.subdistrict_code = s.subdistrict_code
        WHERE s.subdistrict_code = ?
        GROUP BY
            s.subdistrict_code,
            s.subdistrict_name_en;
        `,
        [subdistrict_code],
        (err, results) => {
            if (err) {
                res.status(500).json({
                    error: err.message
                });
            } else {
                res.json(results);
            }
        }
    );
});

app.get("/api/workforce", (req, res) => {
connection.query(
`
select
d.district_code,
d.district_name_en,
sum(c.total_workers) AS total_workers,
sum(c.male_workers) AS male_workers,
sum(c.female_workers) AS female_workers,
sum(c.main_workers) AS main_workers,
sum(c.marginal_workers) AS marginal_workers,
sum(c.non_workers) AS non_workers
FROM census_village_data c
JOIN lgd_villages v
            ON c.village_code = v.village_code
        JOIN lgd_districts d
            ON v.district_code = d.district_code
GROUP BY
            d.district_code,
            d.district_name_en
        ORDER BY total_workers DESC;
`,
(err, results) => {
            if (err) {
                res.status(500).json({
                    error: err.message
                });
            } else {
                res.json(results);
            }
        }
    )
});


app.get("/api/social-development", (req, res) => {
    connection.query(

 ` select
d.district_code, d.district_name_en,
sum(c.literate_population) AS literate_population,
sum(c.male_literate) AS male_literate_population,
sum(c.female_literate) AS female_literate_population,
sum(c.illiterate_population) AS illiterate_population,
sum(c.total_population) AS total_population,
(SUM(c.literate_population) /     NULLIF(SUM(c.total_population), 0) ) * 100 AS literacy_rate
FROM census_village_data c
JOIN lgd_villages v
ON c.village_code = v.village_code
JOIN lgd_districts d
ON v.district_code = d.district_code
GROUP BY d.district_code,
d.district_name_en
ORDER BY literate_population DESC;
`, (err, results) => {
if (err) {
    res.status(500).json({
        error: err.message
});
} else {
res.json(results);
}
});

});
app.get("/api/subdistricts", (req, res) => {

    const districtCode = req.query.district_code;

    // Validate input
    if (!districtCode) {
        return res.status(400).json({
            error: "District code is required"
        });
    }

    // database query
    connection.query(
        `
        SELECT
            subdistrict_code,
            subdistrict_name_en,
            district_code
        FROM lgd_subdistricts
        WHERE district_code = ?
        ORDER BY subdistrict_name_en
        `,
        [districtCode],
        (err, results) => {
            if (err) {
                res.status(500).json({
                    error: err.message
                });
            } else {
                res.json(results);
            }
        }
    );

});

app.get("/api/village-demographics", (req, res) => {
    const { village_code } = req.query;

    if (!village_code) {
        return res.status(400).json({
            error: "Village code is required"
        });
    }

    connection.query(
        `
        SELECT
            v.village_code,
            v.village_name_en,
            c.male_population,
            c.female_population,
            c.child_population,
            c.sc_population,
            c.st_population,
            c.total_population
        FROM census_village_data c
        JOIN lgd_villages v
            ON c.village_code = v.village_code
        WHERE v.village_code = ?;
        `,
        [village_code],
        (err, results) => {
            if (err) {
                res.status(500).json({
                    error: err.message
                });
            } else {
                res.json(results);
            }
        }
    );
});

app.get("/api/villages", (req, res) => {

    const subdistrictCode = req.query.subdistrict_code;
if (!subdistrictCode) {
    return res.status(400).json({
        error: "Sub-district code is required"
    });
}
connection.query(
        `
        SELECT
            village_code,
            village_name_en,
            subdistrict_code,
            district_code
        FROM lgd_villages
        WHERE subdistrict_code = ?
        ORDER BY village_name_en
        `,
        [subdistrictCode],
        (err, results) => {
            if (err) {
                res.status(500).json({
                    error: err.message
                });
            } else {
                res.json(results);
            }
        }
    );
});
app.get("/api/villages/count", (req, res) => {

connection.query(
        `
        SELECT count(*) as total_villages
        FROM lgd_villages
        `,
        (err, results) => {
            if (err) {
                res.status(500).json({
                    error: err.message
                });
            } else {
                res.json(results);
            }
        }
    );
});
require("dotenv").config();

(async () => {
  const APP_TOKEN = process.env.APP_TOKEN;
  const KENTEKEN = process.env.KENTEKEN;
  const url = "https://opendata.rdw.nl/api/v3/views/m9d7-ebf2/query.json";

  const esc = (s) => String(s).replace(/'/g, "''");

  // ✅ Define clean before body
  const clean = KENTEKEN
    ? esc(KENTEKEN.replace(/[^A-Za-z0-9]/g, "").toUpperCase())
    : "";

  const body = {
    query: clean
      ? `SELECT * WHERE (UPPER(REPLACE(kenteken, '-', ''))='${clean}' OR kenteken LIKE '%${clean}%')`
      : "SELECT *",
    page: { pageNumber: 1, pageSize: 5000 },
    includeSynthetic: false,
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-App-Token": APP_TOKEN,
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);

    const data = await res.json();
    console.log(JSON.stringify(data, null, 2));
  } catch (err) {
    console.error("Request failed:", err);
    process.exitCode = 1;
  }
})();

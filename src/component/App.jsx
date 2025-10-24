import React, { useState, useEffect } from "react";

import Info from "./Info";
import Map from "./Map";
import Summary from "./Summary";

export default function App() {
  const [selectedCountry, setSelectedCountry] = useState("Iran");
  const [summary, setSummary] = useState(" ");
  const [info, setInfo] = useState({ flag: "", capital: "", population: "" });
  useEffect(() => {
    async function fetchData() {
      try {
        // ✅ دو درخواست همزمان (بدون توقف یکی برای دیگری)
        const [wikiRes, countryRes] = await Promise.all([
          fetch(
            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
              selectedCountry
            )}`
          ),
          fetch(
            `https://restcountries.com/v3.1/name/${encodeURIComponent(
              selectedCountry
            )}?fullText=true`
          ),
        ]);
        // const response = await fetch(
        //   `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
        //     selectedCountry
        //   )}`
        // );
        // const data = await response.json();
        // ✅ پاسخ‌ها به صورت JSON
        const wikiData = await wikiRes.json();
        const countryData = await countryRes.json();
        //   setSummary(data.extract || "No information found.");
        // } catch (err) {
        //   console.error("❌ Error fetching Wikipedia data:", err);
        // }

        // ✅ استخراج داده‌ها
        setSummary(wikiData.extract || "No Wikipedia summary found.");
        setInfo({
          flag: countryData[0]?.flags?.png || "",
          capital: countryData[0]?.capital?.[0] || "Unknown",
          population: countryData[0]?.population?.toLocaleString() || "Unknown",
          language: countryData[0]?.languages
            ? Object.values(countryData[0].languages).join(", ")
            : "Unknown",
          currency: countryData[0]?.currencies
            ? Object.values(countryData[0].currencies)
                .map((c) => c.name)
                .join(", ")
            : "Unknown",
        });
      } catch (err) {
        console.error("❌ Error fetching data:", err);
      }
    }
    fetchData();
  }, [selectedCountry]);

  function handleSelectedCountry(name) {
    setSelectedCountry(name);
  }
  return (
    <div className="container mt-3">
      <div className="row">
        <div className="col col-md-9">
          <Map handleSelectedCountry={handleSelectedCountry} />
          {/* <img
            src="assets/img/map.jpg"
            className="img-fluid  float-left"
            alt="map"
          /> */}
        </div>
        <div className="col-12 col-md-3">
          <Info info={info} />
        </div>
      </div>
      <div className="row mt-3">
        <Summary summary={summary} />
      </div>
    </div>
  );
}

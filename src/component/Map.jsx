import React, { useState, useEffect } from "react";

import world from "./map.jpg";
import ImageMapper from "../libs/react-img-mapper";

export default function Map({ handleSelectedCountry }) {
  const [mapData, setMapData] = useState(null);

  useEffect(() => {
    import("./coords_clean.json")
      .then((data) => {
        // اگر فایل JSON به‌صورت ESModule بیاد
        const map = data.default || data;
        console.log("✅ JSON imported:", map);

        // حذف مختصات خالی
        const fixed = {
          ...map,
          areas: map.areas.filter(
            (a) => Array.isArray(a.coords) && a.coords.length >= 4
          ),
        };

        setMapData(fixed);
      })
      .catch((err) => console.error("❌ Error loading JSON:", err));
  }, []);

  if (!mapData) return <p style={{ color: "gray" }}>Loading map...</p>;

  return (
    <div style={{ textAlign: "center" }}>
      <h3 style={{ color: "#444" }}>World Map (Clickable)</h3>
      <ImageMapper
        src={world}
        map={mapData}
        width={800}
        onClick={(area) => {
          console.log("✅ Clicked on:", area.name);
          handleSelectedCountry(area.name);
        }}
      />
    </div>
  );
}

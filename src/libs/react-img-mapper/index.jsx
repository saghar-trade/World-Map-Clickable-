import React, { useState, useEffect, useRef } from "react";

export default function ImageMapper({ src, map, width = 800, onClick }) {
  const imgRef = useRef(null);
  const [imgSize, setImgSize] = useState({ width, height: width / 1.353 });
  const [hovered, setHovered] = useState(null);

  // ابعاد واقعی عکس برای مقیاس دقیق
  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      const ratio = img.height / img.width;
      setImgSize({ width, height: width * ratio });
    };
  }, [src, width]);

  if (!map || !Array.isArray(map.areas)) {
    return <img src={src} alt="map" width={width} />;
  }

  // 👇 این دو عدد از map.jpg بدست اومدن
  const ORIGINAL_WIDTH = 1000;
  const ORIGINAL_HEIGHT = 739;
  const SCALE_X = imgSize.width / ORIGINAL_WIDTH;
  const SCALE_Y = imgSize.height / ORIGINAL_HEIGHT;

  const scaleCoords = (coords) =>
    coords.map((n, i) => (i % 2 === 0 ? n * SCALE_X : n * SCALE_Y));

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <img
        ref={imgRef}
        src={src}
        alt={map.name || "map"}
        width={imgSize.width}
        height={imgSize.height}
        style={{ display: "block" }}
      />

      <svg
        width={imgSize.width}
        height={imgSize.height}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        {map.areas.map((area, i) => (
          <polygon
            key={i}
            points={scaleCoords(area.coords).join(",")}
            fill="transparent" // همیشه شفاف
            stroke={hovered === i ? "red" : "transparent"} // فقط وقتی hover شد مرز قرمز
            strokeWidth={hovered === i ? "2" : "0"}
            pointerEvents="auto"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onClick && onClick(area)}
          />
        ))}
      </svg>

      {hovered !== null && (
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            background: "rgba(0,0,0,0.6)",
            color: "#fff",
            padding: "4px 8px",
            borderRadius: "6px",
            fontSize: "13px",
          }}
        >
          {map.areas[hovered]?.name}
        </div>
      )}
    </div>
  );
}

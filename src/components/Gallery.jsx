import React, { useState } from "react";

const images = [
  "https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxfDB8MXxyYW5kb218MHx8bGFwdG9wfHx8fHx8MTY5NTA0MDg3Mw&ixlib=rb-4.0.3&q=80&w=400",
  "https://images.unsplash.com/photo-1593642532842-98d0fd5ebc1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxfDB8MXxyYW5kb218MHx8d29ya2N8fHx8fHwxNjk1MDQwODk4&ixlib=rb-4.0.3&q=80&w=400",
];

const Gallery = () => {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Gallery</h2>
      <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Gallery ${i}`}
            style={{ width: "250px", height: "150px", objectFit: "cover", cursor: "pointer", borderRadius: "8px", boxShadow: "0 4px 8px rgba(0,0,0,0.2)" }}
            onClick={() => setSelected(img)}
          />
        ))}
      </div>

      {/* Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <img
            src={selected}
            alt="Selected"
            style={{ maxWidth: "80%", maxHeight: "80%", borderRadius: "10px", boxShadow: "0 4px 20px rgba(0,0,0,0.5)" }}
          />
        </div>
      )}
    </div>
  );
};

export default Gallery;

import React from "react";

const HomePage = () => {
  return (
    <div>
      <h1 style={{ fontSize: "42px", color: "#8B0000" }}>
        🍽️ Welcome to Spice & Taste Restaurant
      </h1>

      <img
        src="/restaurant.jpg"
        alt="Restaurant Interior"
        width={400}
        style={{
          marginTop: "20px",
          borderRadius: "12px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
        }}
      />

      <section style={{ marginTop: "30px" }}>
        <h2>🌟 Our Speciality</h2>
        <p style={{ fontSize: "18px" }}>
          At Spice & Taste, we serve a fusion of traditional Pakistani flavors 
          and international cuisines. From sizzling BBQ platters to Italian 
          pastas, we ensure every dish is cooked with love and fresh ingredients.
        </p>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2>🍕 Popular Dishes</h2>
        <ul style={{ fontSize: "18px" }}>
          <li>Chicken Karahi</li>
          <li>BBQ Platter</li>
          <li>Pizza (Cheese Burst)</li>
          <li>Biryani Special</li>
          <li>Fresh Juices & Shakes</li>
        </ul>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2>🎶 Ambiance</h2>
        <p style={{ fontSize: "18px" }}>
          Our restaurant offers a family-friendly environment with soft music, 
          elegant interiors, and a welcoming atmosphere to make your dining 
          experience memorable.
        </p>
      </section>
    </div>
  );
};

export default HomePage;

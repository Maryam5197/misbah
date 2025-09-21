import React from "react";

const AboutPage = () => {
  return (
    <div>
      <h1 style={{ fontSize: "42px", color: "#8B0000" }}>ℹ️ About Spice & Taste</h1>
      <p style={{ fontSize: "18px" }}>
        Established in 2015, Spice & Taste has become one of the most loved 
        restaurants in the city. Our chefs bring decades of experience and 
        creativity to the kitchen, blending modern cooking with authentic flavors.
      </p>

      <h2 style={{ marginTop: "25px" }}>🏆 Why Choose Us?</h2>
      <ul style={{ fontSize: "18px" }}>
        <li>Fresh and organic ingredients</li>
        <li>Professional chefs with global experience</li>
        <li>Affordable prices with premium quality</li>
        <li>Warm and welcoming staff</li>
      </ul>
    </div>
  );
};

export default AboutPage;

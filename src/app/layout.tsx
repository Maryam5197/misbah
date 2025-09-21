import React from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "Georgia, serif",
          backgroundColor: "#fff8f0",
          color: "#2c3e50",
        }}
      >
        <main style={{ padding: "50px" }}>{children}</main>

        <footer
          style={{
            backgroundColor: "#8B0000",
            color: "#fff",
            textAlign: "center",
            padding: "20px",
            marginTop: "50px",
          }}
        >
          <p>© 2025 Spice & Taste Restaurant. All Rights Reserved.</p>
        </footer>
      </body>
    </html>
  );
}

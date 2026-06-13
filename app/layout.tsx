import Link from "next/link";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <nav
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "72px",
            backgroundColor: "white",
            boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            padding: "0 36px",
            overflowX: "auto",
            whiteSpace: "nowrap",
          }}
        >
          <Link
            href="/"
            style={{
              fontSize: "34px",
              fontWeight: "900",
              color: "#4f46e5",
              textDecoration: "none",
              marginRight: "70px",
            }}
          >
            FitMe
          </Link>

          <div
            style={{
              display: "flex",
              gap: "24px",
              fontSize: "15px",
              fontWeight: "700",
              alignItems: "center",
            }}
          >
            <Link href="/" style={navStyle}>Home</Link>
            <Link href="/bodytype" style={navStyle}>Style AI</Link>
            <Link href="/upload" style={navStyle}>Outfit AI</Link>
            <Link href="/personal-color" style={navStyle}>Color AI</Link>
            <Link href="/virtual-fitting" style={navStyle}>Virtual Fitting</Link>
            <Link href="/my-closet" style={navStyle}>My Closet</Link>
            <Link href="/compare" style={navStyle}>Compare</Link>
            <Link href="/presentation" style={navStyle}>Presentation</Link>
            <Link href="/login" style={navStyle}>Login</Link>
          </div>
        </nav>

        <div style={{ paddingTop: "72px" }}>
          {children}
        </div>
      </body>
    </html>
  );
}

const navStyle = {
  color: "#333",
  textDecoration: "none",
};
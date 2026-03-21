import "./globals.css";

export const metadata = {
  title: "NorthStar Insurance Platform",
  description: "Secure insurance platform with HTTPS, JWT, RBAC, and role-based workflows."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

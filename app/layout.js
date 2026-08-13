import "./globals.css";

export const metadata = {
  title: "IIM Volunteer Sign-Up",
  description: "Sign up to volunteer with IIM Family Volunteer Sawa.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

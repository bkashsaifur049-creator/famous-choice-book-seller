import Navber from "../components/Navber";
import "./globals.css";

export const metadata = {
  title: "Famous Choice Book Seller",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navber />
        <div>
        {children}
        </div>
      </body>
    </html>
  );
}

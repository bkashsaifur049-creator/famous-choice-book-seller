import Navber from "../components/Navber";
import "./globals.css";

export const metadata = {
  title: "Famous Choice Book Seller",
   verification: {
    google: "Za2F24Mo0o6zTYCdu-Usup1XQZM0GGJSL55s3IBvVos",
  },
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

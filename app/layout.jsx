import { Fraunces, Inter } from "next/font/google";
import { TableProvider } from "@/components/TableContext";
import "./globals.css";

const display = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], style: ["normal", "italic"] });
const sans = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata = {
  title: "Golden India · Golden flavours, Indian essence",
  description: "Indian restaurants in Zürich, Zermatt, Grindelwald, Wengen, Leukerbad, Sursee, Lausanne and Fribourg.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} antialiased`}>
      <body>
        <TableProvider>{children}</TableProvider>
      </body>
    </html>
  );
}

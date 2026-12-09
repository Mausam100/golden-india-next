import { Anton, Space_Mono, Cormorant_Garamond, Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./v2.css";

const display = Playfair_Display({ variable: "--font-v2-display", subsets: ["latin"], weight: ["600", "800", "900"] });
const serif = Cormorant_Garamond({ variable: "--font-v2-serif", subsets: ["latin"], style: ["normal", "italic"], weight: ["400", "500", "600"] });
const title = Anton({ variable: "--font-v2-title", subsets: ["latin"], weight: "400" });
const mono = Space_Mono({ variable: "--font-v2-mono", subsets: ["latin"], weight: ["400", "700"] });
const sans = Plus_Jakarta_Sans({ variable: "--font-v2-sans", subsets: ["latin"] });

export const metadata = {
  title: "Golden India · Version 2",
  description: "Golden India, Indian restaurants across Switzerland. Design version 2.",
};

export default function V2Layout({ children }) {
  return <div className={`v2 ${display.variable} ${serif.variable} ${sans.variable} ${title.variable} ${mono.variable}`}>{children}</div>;
}

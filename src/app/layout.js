import localFont from "next/font/local";
import { DM_Serif_Display } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";

const monaSans = localFont({
  src: "../../public/fonts/MonaSansVF.woff2",
  variable: "--font-mona-sans",
  display: "swap",
  weight: "100 900",
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata = {
  title: "Front-End Developer | Portfolio",
  description: "Personal portfolio of a Front-End Developer.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${monaSans.variable} ${dmSerif.variable} antialiased`}
    >

      <body>
        <CustomCursor />
        {children}
      </body>

    </html>
  );
}

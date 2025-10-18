import "../styles/globals.css";
import localFont from "next/font/local";

export const metadata = {
  title: "Eddybits Innovations",
  description: "Eddybits Innovations",
};

const gilroy = localFont({
  src: '../../public/fonts/gilroy/Gilroy-Regular.ttf',
  display: "swap",
});

// const metropolis = localFont({
//   src: "../data/fonts/Metropolis/Metropolis-Regular.otf",
//   display: "swap",
// });

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={gilroy.className}>
      <body>{children}</body>
    </html>
  );
}

import "../globals.css";
import { Inter } from "next/font/google";
import { Sidebar, Header } from "@/app/components";
import "react-datepicker/dist/react-datepicker.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "WCA Portal",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main
      className={`${inter.className} bg-gxs-milkyway-500 text-gxs-dark h-screen flex flex-col`}
    >
      <Header />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 bg-gxs-milkyway-100 overflow-x-hidden">
          {children}
        </main>
      </div>
    </main>
  );
}

import { Poppins, Roboto } from "next/font/google";

export const poppins = Poppins({ subsets: ["latin"], weight: ["400","500","600","700"], variable: "--font-display" });
export const roboto  = Roboto({ subsets: ["latin"], weight: ["400","500"], variable: "--font-body" });

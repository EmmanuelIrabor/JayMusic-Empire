import { Fira_Code, Montserrat, Syne } from "next/font/google";

const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });
const fira = Fira_Code({ subsets: ["latin"], variable: "--font-fira" });

export const fontVariables = `${syne.variable} ${montserrat.variable} ${fira.variable}`;

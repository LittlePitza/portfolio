import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import type { ReactNode } from "react";
import styles from "@/components/lab/lab.module.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

// A preview to choose from, not a page of the site.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function LabLayout({ children }: { children: ReactNode }) {
  return <div className={`${archivo.variable} ${styles.lab}`}>{children}</div>;
}

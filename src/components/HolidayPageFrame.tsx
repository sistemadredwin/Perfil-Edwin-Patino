"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import styles from "@/app/home-holiday.module.css";

type HolidayPageFrameProps = {
  children: ReactNode;
};

const holidayPaths = new Set([
  "/",
  "/formacion",
  "/reuniones",
  "/logros",
  "/galeria",
  "/contacto",
]);

export function HolidayPageFrame({ children }: HolidayPageFrameProps) {
  const pathname = usePathname();
  const isHolidayPage =
    pathname !== null &&
    (holidayPaths.has(pathname) || pathname.startsWith("/reuniones/"));

  if (!isHolidayPage) return children;

  return (
    <div className={`${styles.page} ${pathname === "/" ? styles.home : styles.inner}`}>
      <div className={styles.decorations} aria-hidden="true">
        <span className={`${styles.figure} ${styles.santa}`}>🎅</span>
        <span className={`${styles.figure} ${styles.snowman}`}>⛄</span>
        <span className={`${styles.figure} ${styles.reindeer}`}>🦌</span>
        <span className={`${styles.figure} ${styles.elf}`}>🧝</span>
        <span className={`${styles.figure} ${styles.penguin}`}>🐧</span>
        <span className={`${styles.figure} ${styles.tree}`}>🎄</span>
      </div>
      {children}
    </div>
  );
}

"use client";
import React from "react";
import { useI18n } from "@/i18n/context";

const persianDigits = "۰۱۲۳۴۵۶۷۸۹";

const Footer = () => {
  const { t, isFa } = useI18n();
  const year = new Date().getFullYear();
  const displayYear = isFa
    ? String(year).replace(/\d/g, (d) => persianDigits[Number(d)])
    : String(year);

  return (
    <footer className="border-t border-neutral-100 px-5 py-4 text-center text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400 md:text-[13px]">
      <span className="font-semibold">{displayYear} </span>
      &#8212; {t.footer.builtBy}
    </footer>
  );
};

export { Footer };

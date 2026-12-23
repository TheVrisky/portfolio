"use client";

import type { ElementType } from "react";
import {
  IconBrandAndroid,
  IconBrandJavascript,
  IconBrandPhp,
  IconBrandPython,
  IconBrandTypescript,
} from "./icons";
import { Heading } from "./Heading";
import { useI18n } from "@/i18n/context";
import type { Dictionary } from "@/i18n/dictionary";

type ToolKey = keyof Dictionary["home"]["techStackRoles"];

const tools: {
  key: ToolKey;
  name: string;
  icon: ElementType;
  tone: string;
}[] = [
  { key: "typescript", name: "JavaScript / TypeScript", icon: IconBrandJavascript, tone: "bg-yellow-50 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-300" },
  { key: "nodejs", name: "PHP / Laravel", icon: IconBrandPhp, tone: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400" },
  { key: "react", name: "Kotlin / Android", icon: IconBrandAndroid, tone: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" },
  { key: "postgresql", name: "Python", icon: IconBrandPython, tone: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400" },
];

export const TechStack = () => {
  const { t } = useI18n();

  return (
    <section aria-labelledby="tech-stack-heading">
      <Heading
        as="h2"
        id="tech-stack-heading"
        className="mb-5 mt-16 text-xl font-black md:mt-20 md:text-2xl lg:text-2xl"
      >
        {t.home.techStack}
      </Heading>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <li
              key={tool.key}
              className="flex flex-col gap-2.5 rounded-xl border border-neutral-200/80 bg-white p-3.5 transition-colors hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700 dark:hover:bg-neutral-800/50 xl:flex-row xl:items-center xl:gap-3 xl:p-4"
            >
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${tool.tone}`}>
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold leading-6 text-primary">
                  {tool.name}
                </span>
                <span className="block text-xs leading-5 text-secondary">
                  {t.home.techStackRoles[tool.key]}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

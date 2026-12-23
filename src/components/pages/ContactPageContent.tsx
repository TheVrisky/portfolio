"use client";

import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Paragraph } from "@/components/Paragraph";
import { useI18n } from "@/i18n/context";

export function ContactPageContent() {
  const { t } = useI18n();
  return (
    <Container>
      <span className="mb-3 block text-4xl leading-none" aria-hidden="true">
        ✉️
      </span>
      <Heading className="font-black">{t.contact.heading}</Heading>
      <Paragraph className="mt-4 max-w-2xl">{t.contact.intro}</Paragraph>
      <Paragraph className="mt-5">
        <a
          href="https://github.com/TheVrisky"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center rounded-lg bg-neutral-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
        >
          GitHub
        </a>
      </Paragraph>
    </Container>
  );
}

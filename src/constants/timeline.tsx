export type TimelineItem = {
  company: string;
  title: string;
  date: string;
  description: string;
  responsibilities: string[];
  fa: {
    company: string;
    title: string;
    date: string;
    description: string;
    responsibilities: string[];
  };
};

// No employment or education details are published until verified.
export const timeline: TimelineItem[] = [];
export const education: TimelineItem[] = [];

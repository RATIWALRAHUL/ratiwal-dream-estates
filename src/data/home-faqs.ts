import { DEFAULT_FAQS } from "@/data/faqs";

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: HomeFaqItem[] = DEFAULT_FAQS.filter((item) => item.showOnHome).map(
  ({ question, answer }) => ({ question, answer })
);

import { ViewTransition } from "react";
import type {} from "react/canary";

export default function MarketingTemplate({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="marketing-enter" exit="marketing-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

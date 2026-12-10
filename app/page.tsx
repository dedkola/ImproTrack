import { MarketingHome } from "@/components/marketing-home";
import { toDateKey } from "@/lib/date";

export default function HomePage() {
  // The page is prerendered, so the demo's "today" is the build date. Passing
  // it down keeps the server HTML and the client's first render identical.
  const anchorKey = toDateKey(new Date());

  return <MarketingHome anchorKey={anchorKey} />;
}

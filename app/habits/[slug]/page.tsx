import { redirect } from "next/navigation";
import { getHabitHref, safeDecodeURIComponent } from "@/lib/habits";

export default async function LegacyHabitDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  redirect(getHabitHref(safeDecodeURIComponent(slug)));
}

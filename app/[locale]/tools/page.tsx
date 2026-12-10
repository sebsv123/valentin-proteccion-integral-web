import { renderTools, toolsMetadata } from "@/lib/tools-centre/page";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export const generateMetadata = () => toolsMetadata("en");
export default async function Page(props: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ partner?: string | string[] }>;
}) {
  if ((await props.params).locale !== "en") notFound();
  return renderTools("en", props.searchParams);
}

import { renderTools, toolsMetadata } from "@/lib/tools-centre/page";

export const dynamic = "force-dynamic";
export const generateMetadata = () => toolsMetadata("es");
export default async function Page(props: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ partner?: string | string[] }>;
}) {
  return renderTools("es", props.searchParams);
}

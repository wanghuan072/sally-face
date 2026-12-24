import { createMetadata } from "@/seo/metadata";
import { tdk } from "@/seo/tdk";
import { ReferencePage } from "@/page/reference/ReferencePage";

export const metadata = createMetadata(tdk.puzzles);

export default function Page() {
  return <ReferencePage mode="puzzles" />;
}

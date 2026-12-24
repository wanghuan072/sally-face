import { createMetadata } from "@/seo/metadata";
import { tdk } from "@/seo/tdk";
import { ReferencePage } from "@/page/reference/ReferencePage";

export const metadata = createMetadata(tdk.codes);

export default function Page() {
  return <ReferencePage mode="codes" />;
}

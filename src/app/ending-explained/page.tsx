import { createMetadata } from "@/seo/metadata";
import { tdk } from "@/seo/tdk";
import { EndingPage } from "@/page/reference/EndingPage";

export const metadata = createMetadata(tdk.ending);

export default function Page() {
  return <EndingPage />;
}

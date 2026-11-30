import { llmsFullTxt, markdown } from "@/lib/llms";

/** Full text of every post, for language models (linked from /llms.txt). */
export function GET() {
  return markdown(llmsFullTxt());
}

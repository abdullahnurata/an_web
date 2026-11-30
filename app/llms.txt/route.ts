import { llmsTxt, markdown } from "@/lib/llms";

/** https://llmstxt.org guide to the site for language models. */
export function GET() {
  return markdown(llmsTxt());
}

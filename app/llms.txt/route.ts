import { LlmsTxt } from "@/lib/llms";

export function GET() {
  return new Response(LlmsTxt.body(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

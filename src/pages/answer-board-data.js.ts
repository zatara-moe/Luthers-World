// The Answer Board's clues, built from the lessons in public/confirmation.html.
// Nothing to edit here: fix a lesson's key terms and the board updates itself.
import { boardBank } from "../lib/lessons";
export const GET = () =>
  new Response(
    "/* Answer Board clues, built from the lessons at build time. Do not edit by hand. */\nvar AB_BOOKS=" +
      JSON.stringify(boardBank()) + ";\n",
    { headers: { "Content-Type": "text/javascript; charset=utf-8" } });

// Spanish Answer Board and Hidden Words clues, from the checked Spanish lessons.
import { boardBankEs } from "../../lib/lessons";
export const GET = () =>
  new Response(
    "/* Spanish Answer Board clues, built from the Spanish lessons at build time. Do not edit by hand. */\nvar AB_BOOKS=" +
      JSON.stringify(boardBankEs()) + ";\n",
    { headers: { "Content-Type": "text/javascript; charset=utf-8" } });

"use client";

import AskElsewhere from "./AskElsewhere";
import { getSettings } from "@/lib/storage";
import { aiSiteUrl, aiSiteLabel } from "@/lib/aisites";
import { ONELINER_PROMPT } from "@/lib/onelinerprompt";

// 📝 One-liner — kisi bhi PYQ card se.
//
// ✨ wala button sawaal ka POORA jawab maangta hai; ye wahi sawaal ek line
// mein maangta hai. Dabate hi: prompt + sawaal clipboard par, AI site khul
// jati hai.

export default function OneLinerBtn({ q, subject }) {
  const site = getSettings().askAiSite;
  return (
    <AskElsewhere
      q={q}
      subject={subject}
      className="btn btn--sm q-act--keep"
      url={aiSiteUrl(site)}
      label="📝"
      prompt={ONELINER_PROMPT}
      title={`One-liner ka prompt + question copy karke ${aiSiteLabel(site)} kholo.`}
    />
  );
}

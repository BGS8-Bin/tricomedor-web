"use client";

import { dict } from "@/i18n/dict";
import { useLang } from "@/i18n/useLang";
import { OPEN_FAQ_EVENT } from "./FaqChat";

export function OpenChatButton() {
  const t = dict(useLang()).faqPage;
  return (
    <button className="btn btn-p" type="button" onClick={() => window.dispatchEvent(new Event(OPEN_FAQ_EVENT))}>
      {t.openChat}
    </button>
  );
}

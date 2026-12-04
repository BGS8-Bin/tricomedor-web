"use client";

import { OPEN_FAQ_EVENT } from "./FaqChat";

export function OpenChatButton() {
  return (
    <button className="btn btn-p" type="button" onClick={() => window.dispatchEvent(new Event(OPEN_FAQ_EVENT))}>
      Abrir asistente de preguntas
    </button>
  );
}

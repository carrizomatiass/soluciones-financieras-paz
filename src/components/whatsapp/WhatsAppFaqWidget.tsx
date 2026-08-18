"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { FAQ_WIDGET, CATEGORIA_LABEL, type FaqCategoria } from "@/lib/data/faq-widget";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { trackFaqChipClick, trackWhatsAppClick } from "@/lib/analytics";
import { RichText } from "@/components/ui/RichText";

const CATEGORIAS: FaqCategoria[] = ["alquiler", "compra", "general"];

/** Saca el emoji líder de un chipLabel tipo "💵 Precio" -> "Precio". */
function sinEmoji(chipLabel: string) {
  return chipLabel.replace(/^\S+\s*/, "");
}

export function WhatsAppFaqWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [customQuestion, setCustomQuestion] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);

  const selected = useMemo(
    () => FAQ_WIDGET.find((f) => f.id === selectedId) ?? null,
    [selectedId],
  );

  useEffect(() => {
    if (!isOpen) return;
    panelRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  function handleChipClick(id: string, categoria: FaqCategoria) {
    setSelectedId(id);
    trackFaqChipClick(id, categoria);
  }

  const puedeEnviar = customQuestion.trim().length > 0 || selected !== null;

  function handleAbrirWhatsApp() {
    if (!puedeEnviar) return;

    // Si el usuario escribió algo, se usa eso. Si no, se manda la pregunta
    // del chip elegido como contexto (no la respuesta completa).
    const mensaje =
      customQuestion.trim() ||
      (selected ? `Hola! Tenía una duda sobre: ${sinEmoji(selected.chipLabel)}` : "");

    trackWhatsAppClick("faq_widget");
    window.open(buildWhatsAppLink(mensaje), "_blank", "noopener,noreferrer");
  }

  if (!isOpen) {
    return (
      <button
        type="button"
        aria-label="Abrir ayuda por WhatsApp"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-black/40 transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg focus:ring-[#25D366]"
      >
        <MessageCircle className="h-7 w-7 text-white" fill="currentColor" />
      </button>
    );
  }

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label="¿En qué te ayudamos?"
      tabIndex={-1}
      className="fixed bottom-5 right-5 left-5 z-50 flex max-h-[80vh] flex-col rounded-2xl border border-border-subtle bg-surface p-4 shadow-2xl outline-none sm:left-auto sm:w-[360px]"
    >
      <div className="mb-2 flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-semibold">
          <MessageCircle className="h-5 w-5 text-accent" />
          ¿En qué te ayudamos?
        </h3>
        <button
          type="button"
          aria-label="Cerrar"
          onClick={() => setIsOpen(false)}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <p className="mb-3 text-sm text-muted-foreground">
        Respuestas al toque — quizás tu duda ya está acá:
      </p>

      {selected && (
        <div className="mb-3 shrink-0 rounded-lg border border-accent bg-accent/5 p-3 text-sm">
          <RichText text={selected.respuesta} />
        </div>
      )}

      <div className="min-h-0 flex-1 overflow-y-auto pr-1">
        {CATEGORIAS.map((cat) => (
          <div key={cat} className="mb-3">
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {CATEGORIA_LABEL[cat]}
            </p>
            <div className="flex flex-wrap gap-2">
              {FAQ_WIDGET.filter((f) => f.categoria === cat).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => handleChipClick(f.id, f.categoria)}
                  className={`rounded-full border px-3 py-1 text-sm transition ${
                    selectedId === f.id
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-border-subtle text-muted-foreground hover:border-accent hover:text-foreground"
                  }`}
                >
                  {f.chipLabel}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <label htmlFor="faq-widget-textarea" className="mb-1 block text-sm text-muted-foreground">
        ¿Otra duda? Escribila y seguí por WhatsApp:
      </label>
      <textarea
        id="faq-widget-textarea"
        value={customQuestion}
        onChange={(e) => setCustomQuestion(e.target.value)}
        placeholder="Escribila acá. Ej: ¿qué requisitos piden para alquilar una moto?"
        rows={3}
        className="mb-3 w-full resize-none rounded-lg border border-border-subtle bg-bg p-2 text-sm placeholder:text-muted-foreground focus:border-accent focus:outline-none"
      />

      <button
        type="button"
        onClick={handleAbrirWhatsApp}
        disabled={!puedeEnviar}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-40"
      >
        Abrir WhatsApp con mi consulta →
      </button>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { CREATOR_NAME, DONATION_URL } from "./siteConfig";
import { FAQ_ITEMS, UI_COPY, type FaqCategory, type Locale } from "./types";
import { ChevronDownIcon, CloseIcon, HeartIcon } from "./Icons";

interface HelpDialogProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
}

export function HelpDialog({ open, locale, onClose }: HelpDialogProps) {
  const [filter, setFilter] = useState<FaqCategory>("all");
  const copy = UI_COPY[locale];

  if (!open) return null;

  const filtered =
    filter === "all" ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.category === filter);

  const chips: { id: FaqCategory; label: string }[] = [
    { id: "all", label: copy.filterAll },
    { id: "gifts", label: copy.filterGifts },
    { id: "tree", label: copy.filterTree },
    { id: "code", label: copy.filterCode },
  ];

  return (
    <>
      <div className="sheet-overlay" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-title"
        className="sheet sheet--bottom sheet--help"
      >
        <div className="sheet__grip" />
        <div className="sheet__head">
          <div>
            <h2 id="help-title" className="sheet__title">
              {copy.helpTitle}
            </h2>
            <p className="sheet__step">{copy.helpStep}</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <CloseIcon />
          </button>
        </div>

        <div className="sheet__body help">
          <div className="help__filters">
            {chips.map((c) => (
              <button
                key={c.id}
                type="button"
                className="help__chip"
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          {filtered.map((item, idx) => (
            <details key={item.q.en} className="help__item" open={idx === 0 && filter === "all"}>
              <summary className="help__q">
                <span>{item.q[locale]}</span>
                <ChevronDownIcon />
              </summary>
              <p className="help__a">{item.a[locale]}</p>
            </details>
          ))}

          {DONATION_URL && (
            <a
              className="coffee coffee--help"
              href={DONATION_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <HeartIcon />
              <span>
                {copy.coffeePrefix} <strong>{copy.coffeeStrong}</strong>
              </span>
            </a>
          )}

          {CREATOR_NAME && (
            <div className="help__contact">
              <p>
                {locale === "es"
                  ? `Hecho por ${CREATOR_NAME}`
                  : locale === "pt"
                    ? `Feito por ${CREATOR_NAME}`
                    : `Made by ${CREATOR_NAME}`}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSiteHost } from "./useSiteHost";
import { UI_COPY, type Locale } from "./types";
import { CloseIcon } from "./Icons";

interface OpenTreeDialogProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
}

export function OpenTreeDialog({ open, locale, onClose }: OpenTreeDialogProps) {
  const router = useRouter();
  const [treeCode, setTreeCode] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [error, setError] = useState("");
  const copy = UI_COPY[locale];
  const siteHost = useSiteHost();

  if (!open) return null;

  const cleanCode = (val: string) => {
    const trimmed = val.trim();
    const match = trimmed.match(/\/a\/([a-zA-Z0-9]{4,10})/);
    if (match) return match[1].toLowerCase();
    return trimmed.replace(/[^a-zA-Z0-9]/g, "").toLowerCase().slice(0, 6);
  };

  const previewId = cleanCode(treeCode) || "k7qm2x";
  const isExample = !cleanCode(treeCode);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = cleanCode(treeCode);
    if (!id) {
      setError(
        locale === "es"
          ? "Introduce el código del árbol."
          : locale === "pt"
            ? "Digite o código da árvore."
            : "Please enter a tree code."
      );
      return;
    }
    const keyParam = accessCode.trim() ? `?key=${encodeURIComponent(accessCode.trim().toUpperCase())}` : "";
    onClose();
    router.push(`/a/${id}${keyParam}`);
  };

  return (
    <>
      <div className="sheet-overlay" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="open-tree-title"
        className="sheet sheet--bottom sheet--enter"
      >
        <div className="sheet__grip" />
        <div className="sheet__head">
          <div>
            <h2 id="open-tree-title" className="sheet__title">
              {copy.openTitle}
            </h2>
            <p className="sheet__step">{copy.openStep}</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <CloseIcon />
          </button>
        </div>

        <form className="enter-form" onSubmit={handleSubmit}>
          <label className="field">
            <span className="field__label">{copy.treeCode}</span>
            <input
              type="text"
              className="input"
              placeholder="k7qm2x"
              value={treeCode}
              onChange={(e) => {
                setError("");
                setTreeCode(e.target.value);
              }}
            />
            <span className="hint">{copy.treeCodeHint}</span>
            <span className="anatomy">
              <span className="anatomy__host">{siteHost}/a/</span>
              <span className={`anatomy__id ${isExample ? "is-example" : ""}`}>{previewId}</span>
            </span>
          </label>

          <label className="field">
            <span className="field__label">
              <span>{copy.accessCode}</span>
              <span className="field__optional">{copy.accessCodeOptional}</span>
            </span>
            <input
              type="text"
              className="input code-input"
              placeholder="ABCD-EFGH"
              value={accessCode}
              onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
            />
            <span className="hint">
              {copy.accessCodeHint}{" "}
              <Link href="/codigo" className="text-link text-link--inline" onClick={onClose}>
                {copy.lostCode}
              </Link>
            </span>
          </label>

          {error && <p className="error">{error}</p>}

          <button type="submit" className="btn btn--pino btn--block">
            {copy.seeTree}
          </button>
        </form>
      </div>
    </>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import {
  BAUBLES,
  GLAZES,
  LIGHTS,
  TOPPERS,
  UI_COPY,
  type Locale,
  type TreeConfig,
} from "./types";
import { BaublesPreviewIcon, CloseIcon, LightsPreviewIcon, TopperPreviewIcon } from "./Icons";

interface MakeTreeSheetProps {
  open: boolean;
  locale: Locale;
  config: TreeConfig;
  onChange: (next: TreeConfig) => void;
  onClose: () => void;
  onSubmit: (config: TreeConfig) => void;
}

export function MakeTreeSheet({
  open,
  locale,
  config,
  onChange,
  onClose,
  onSubmit,
}: MakeTreeSheetProps) {
  const [isDesktop, setIsDesktop] = useState(true);
  const [error, setError] = useState("");
  const copy = UI_COPY[locale];

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 900);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (!open) return null;

  const activeGlaze = GLAZES.find((g) => g.id === config.glaze)?.label[locale] ?? "";
  const activeTopper = TOPPERS.find((t) => t.id === config.topper)?.label[locale] ?? "";
  const activeLights = LIGHTS.find((l) => l.id === config.lights)?.label[locale] ?? "";
  const activeBaubles = BAUBLES.find((b) => b.id === config.baubles)?.label[locale] ?? "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!config.name.trim()) {
      setError(
        locale === "es"
          ? "Escribe tu nombre para crear el árbol."
          : locale === "pt"
            ? "Digite seu nome para criar a árvore."
            : "Please enter your name."
      );
      return;
    }
    setError("");
    onSubmit(config);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="make-tree-title"
      className={`sheet sheet--create ${isDesktop ? "sheet--right" : "sheet--bottom"}`}
    >
      {!isDesktop && <div className="sheet__grip" />}
      <div className="sheet__head">
        <div>
          <h2 id="make-tree-title" className="sheet__title">
            {copy.makeTitle}
          </h2>
          <p className="sheet__step">{copy.makeStep}</p>
        </div>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
          <CloseIcon />
        </button>
      </div>

      <form className="sheet__form" onSubmit={handleSubmit}>
        <div className="sheet__body">
          <label className="field">
            <span className="field__label">{copy.yourName}</span>
            <input
              type="text"
              className="input"
              placeholder={copy.namePlaceholder}
              value={config.name}
              aria-invalid={error ? "true" : undefined}
              onChange={(e) => {
                setError("");
                onChange({ ...config, name: e.target.value });
              }}
            />
          </label>

          <fieldset className="group">
            <legend className="group__label">
              <span>{copy.glaze}</span>
              <span className="group__value">{activeGlaze}</span>
            </legend>
            <div className="swatches">
              {GLAZES.map((g) => (
                <label
                  key={g.id}
                  className="swatch"
                  style={{ "--c": g.hex } as React.CSSProperties}
                  title={g.label[locale]}
                >
                  <input
                    type="radio"
                    name="glaze"
                    value={g.id}
                    checked={config.glaze === g.id}
                    onChange={() => onChange({ ...config, glaze: g.id })}
                    aria-label={g.label[locale]}
                  />
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="group">
            <legend className="group__label">
              <span>{copy.topper}</span>
              <span className="group__value">{activeTopper}</span>
            </legend>
            <div className="toppers">
              {TOPPERS.map((t) => (
                <label key={t.id} className="opt opt--topper">
                  <input
                    type="radio"
                    name="topper"
                    value={t.id}
                    checked={config.topper === t.id}
                    onChange={() => onChange({ ...config, topper: t.id })}
                  />
                  <TopperPreviewIcon topper={t.id} />
                  <span>{t.label[locale]}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="group">
            <legend className="group__label">
              <span>{copy.lights}</span>
              <span className="group__value">{activeLights}</span>
            </legend>
            <div className="lights">
              {LIGHTS.map((l) => (
                <label key={l.id} className="opt opt--lights">
                  <input
                    type="radio"
                    name="lights"
                    value={l.id}
                    checked={config.lights === l.id}
                    onChange={() => onChange({ ...config, lights: l.id })}
                  />
                  <LightsPreviewIcon lights={l.id} />
                  <span>{l.label[locale]}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="group">
            <legend className="group__label">
              <span>{copy.baubles}</span>
              <span className="group__value">{activeBaubles}</span>
            </legend>
            <div className="ornaments">
              {BAUBLES.map((b) => (
                <label key={b.id} className="opt opt--ornaments">
                  <input
                    type="radio"
                    name="baubles"
                    value={b.id}
                    checked={config.baubles === b.id}
                    onChange={() => onChange({ ...config, baubles: b.id })}
                  />
                  <BaublesPreviewIcon baubles={b.id} />
                  <span>{b.label[locale]}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="sheet__foot">
          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn btn--pino btn--block">
            {copy.makeMyTree}
          </button>
          <p className="hint sheet__fine">{copy.freeNote}</p>
        </div>
      </form>
    </div>
  );
}

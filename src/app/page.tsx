"use client";

import React, { useCallback, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TreeStage } from "@/components/sites/abeto/TreeStage";
import { MakeTreeSheet } from "@/components/sites/abeto/MakeTreeSheet";
import { HelpDialog } from "@/components/sites/abeto/HelpDialog";
import { OpenTreeDialog } from "@/components/sites/abeto/OpenTreeDialog";
import {
  HelpIcon,
  HeartIcon,
  KeyIcon,
  MoonIcon,
  SoundOffIcon,
  SoundOnIcon,
  SunIcon,
} from "@/components/sites/abeto/Icons";
import { playChime, startMusicBox, stopMusicBox } from "@/components/sites/abeto/musicBox";
import { saveTreeRecord } from "@/components/sites/abeto/storage";
import { DONATION_URL, SITE_NAME } from "@/components/sites/abeto/siteConfig";
import { UI_COPY, type Locale, type SavedTree, type TreeConfig } from "@/components/sites/abeto/types";

export default function HomePage() {
  const router = useRouter();
  const [locale, setLocale] = useState<Locale>("en");
  const [soundOn, setSoundOn] = useState(false);
  const [nightMode, setNightMode] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [openTreeOpen, setOpenTreeOpen] = useState(false);

  const [config, setConfig] = useState<TreeConfig>({
    name: "",
    glaze: "pine",
    topper: "diamond",
    lights: "warm",
    baubles: "glass",
  });

  const copy = UI_COPY[locale];

  const handleToggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      if (next) startMusicBox();
      else stopMusicBox();
      return next;
    });
  }, []);

  const handleConfigChange = useCallback(
    (next: TreeConfig) => {
      setConfig(next);
      if (soundOn) playChime();
    },
    [soundOn]
  );

  const handleCreateSubmit = useCallback(
    async (finalConfig: TreeConfig) => {
      try {
        const res = await fetch("/api/trees", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(finalConfig),
        });
        if (!res.ok) throw new Error("Failed to create tree");
        const saved = (await res.json()) as SavedTree;
        saveTreeRecord(saved);
        if (soundOn) playChime();
        router.push(`/a/${saved.code}?key=${encodeURIComponent(saved.accessCode)}&new=1`);
      } catch (err) {
        console.error(err);
      }
    },
    [router, soundOn]
  );

  return (
    <main className={`home ${nightMode ? "is-night" : ""}`}>
      <TreeStage config={config} mode={isCreating ? "creating" : "home"} nightMode={nightMode} />

      <header className="topbar">
        <Link className="wordmark" aria-label={`${SITE_NAME}, home`} href="/">
          {SITE_NAME}
        </Link>
        <div className="topbar__end">
          <button
            type="button"
            className="icon-btn"
            aria-pressed={nightMode}
            aria-label={nightMode ? "Daylight mode" : "Candlelit night mode"}
            onClick={() => setNightMode((prev) => !prev)}
          >
            {nightMode ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Help"
            aria-haspopup="dialog"
            onClick={() => setHelpOpen(true)}
          >
            <HelpIcon />
          </button>

          <label className="lang-toggle">
            <span aria-hidden="true">{copy.codeLabel}</span>
            <select
              aria-label="Language"
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
            >
              <option value="es" lang="es">
                Español
              </option>
              <option value="en" lang="en">
                English
              </option>
              <option value="pt" lang="pt">
                Português
              </option>
            </select>
          </label>

          <button
            type="button"
            className="icon-btn"
            aria-pressed={soundOn}
            aria-label={soundOn ? "Mute" : "Turn sound on"}
            onClick={handleToggleSound}
          >
            {soundOn ? <SoundOnIcon /> : <SoundOffIcon />}
          </button>
        </div>
      </header>

      <div className={`home__top ${isCreating ? "is-hidden" : ""}`}>
        <h1 className="display rise">{copy.heroTitle}</h1>
        <p className="home__lede">{copy.heroLede}</p>
      </div>

      <div className={`home__bottom ${isCreating ? "is-hidden" : ""}`}>
        <button
          type="button"
          className="btn btn--pino btn--hero"
          onClick={() => setIsCreating(true)}
        >
          {copy.makeMyTree}
        </button>

        <button
          type="button"
          className="have-tree"
          onClick={() => setOpenTreeOpen(true)}
        >
          <KeyIcon />
          <span>
            {copy.haveTreePrefix} <strong>{copy.haveTreeStrong}</strong>
          </span>
        </button>

        {DONATION_URL && (
          <a
            className="coffee"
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
      </div>

      <MakeTreeSheet
        open={isCreating}
        locale={locale}
        config={config}
        onChange={handleConfigChange}
        onClose={() => setIsCreating(false)}
        onSubmit={handleCreateSubmit}
      />

      <HelpDialog open={helpOpen} locale={locale} onClose={() => setHelpOpen(false)} />
      <OpenTreeDialog open={openTreeOpen} locale={locale} onClose={() => setOpenTreeOpen(false)} />
    </main>
  );
}

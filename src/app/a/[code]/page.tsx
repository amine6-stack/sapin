"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { TreeStage } from "@/components/sites/abeto/TreeStage";
import { getSavedTree } from "@/components/sites/abeto/storage";
import { SITE_NAME, getSiteOrigin } from "@/components/sites/abeto/siteConfig";
import { playChime, startMusicBox, stopMusicBox } from "@/components/sites/abeto/musicBox";
import { downloadStoryCard } from "@/components/sites/abeto/storyCard";
import type { GiftItem, SavedTree } from "@/components/sites/abeto/types";
import {
  CloseIcon,
  HeartIcon,
  LinkIcon,
  MoonIcon,
  SoundOffIcon,
  SoundOnIcon,
  SunIcon,
} from "@/components/sites/abeto/Icons";

const GIFT_WRAPS = [
  { id: "velvet-red", label: "Velvet Red", color: "#a63329", ribbon: "#b59656" },
  { id: "midnight", label: "Midnight Blue", color: "#1d314d", ribbon: "#b59656" },
  { id: "ivory-rose", label: "Ivory & Rose", color: "#f1efe9", ribbon: "#c88a8e" },
  { id: "champagne", label: "Champagne", color: "#a88635", ribbon: "#c78d93" },
  { id: "plum", label: "Plum", color: "#4a223b", ribbon: "#f3f1eb" },
  { id: "pine", label: "Pine", color: "#1f3a2e", ribbon: "#d8b56c" },
];

type LoadedTree = Omit<SavedTree, "accessCode"> & {
  accessCode?: string;
  isOwner: boolean;
};

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isChristmas: boolean;
}

function getChristmasCountdown(): CountdownParts {
  const now = new Date();
  const isChristmas = now.getMonth() === 11 && now.getDate() === 25;
  if (isChristmas) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isChristmas: true };
  }
  let target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
  if (now.getTime() > target.getTime()) {
    target = new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0);
  }
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isChristmas: false };
}

export default function TreePage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = use(params);
  const searchParams = useSearchParams();
  const keyParam = searchParams.get("key") ?? "";
  const isNew = searchParams.get("new") === "1";

  const [tree, setTree] = useState<LoadedTree | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [nightMode, setNightMode] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [toast, setToast] = useState("");
  const [copiedFriends, setCopiedFriends] = useState(false);
  const [copiedPrivate, setCopiedPrivate] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);
  const [selectedWrap, setSelectedWrap] = useState(GIFT_WRAPS[0]);
  const [fromName, setFromName] = useState("");
  const [message, setMessage] = useState("");
  const [showKeyCard, setShowKeyCard] = useState(isNew);

  const [countdown, setCountdown] = useState<CountdownParts>(() => getChristmasCountdown());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getChristmasCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;
    const url = keyParam
      ? `/api/trees/${encodeURIComponent(code)}?key=${encodeURIComponent(keyParam)}`
      : `/api/trees/${encodeURIComponent(code)}`;
    fetch(url)
      .then(async (res) => {
        if (!active) return;
        if (res.status === 404) {
          setNotFound(true);
          return;
        }
        if (!res.ok) throw new Error("Failed to load tree");
        const data = (await res.json()) as { tree: LoadedTree };
        if (!active) return;
        const local = getSavedTree(code);
        setTree({
          ...data.tree,
          accessCode: local?.accessCode || keyParam || undefined,
        });
        // Public link opens directly on the gift-leaving form for friends
        if (!data.tree.isOwner) {
          setGiftOpen(true);
        }
      })
      .catch((err) => {
        console.error(err);
      });
    return () => {
      active = false;
    };
  }, [code, keyParam]);

  // Live sync: poll for new gifts every 8s when tab is visible
  useEffect(() => {
    const interval = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      const url = keyParam
        ? `/api/trees/${encodeURIComponent(code)}?key=${encodeURIComponent(keyParam)}`
        : `/api/trees/${encodeURIComponent(code)}`;
      fetch(url)
        .then((r) => (r.ok ? r.json() : null))
        .then((data: { tree: LoadedTree } | null) => {
          if (!data) return;
          setTree((prev) => {
            if (!prev) return prev;
            if (data.tree.gifts.length > prev.gifts.length) {
              setToast("A new gift arrived under the tree!");
              setTimeout(() => setToast(""), 3200);
            }
            return { ...prev, gifts: data.tree.gifts };
          });
        })
        .catch(() => {});
    }, 8000);
    return () => window.clearInterval(interval);
  }, [code, keyParam]);

  const friendsUrl = `${getSiteOrigin()}/a/${code}`;
  const privateUrl = tree?.accessCode
    ? `${getSiteOrigin()}/a/${code}?key=${encodeURIComponent(tree.accessCode)}`
    : "";

  const handleCopyFriends = () => {
    navigator.clipboard?.writeText(friendsUrl);
    setCopiedFriends(true);
    setTimeout(() => setCopiedFriends(false), 2000);
  };

  const handleCopyPrivate = () => {
    if (!privateUrl) return;
    navigator.clipboard?.writeText(privateUrl);
    setCopiedPrivate(true);
    setTimeout(() => setCopiedPrivate(false), 2000);
  };

  const handleToggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      if (next) startMusicBox();
      else stopMusicBox();
      return next;
    });
  };

  const handleLeaveGift = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !tree || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/trees/${encodeURIComponent(code)}/gifts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          from: fromName.trim() || "A friend",
          message: message.trim(),
          color: selectedWrap.color,
          ribbonColor: selectedWrap.ribbon,
        }),
      });
      if (!res.ok) throw new Error("Failed to leave gift");
      const data = (await res.json()) as { gift: GiftItem };
      setTree((prev) => (prev ? { ...prev, gifts: [...prev.gifts, data.gift] } : prev));
      setFromName("");
      setMessage("");
      setGiftOpen(false);
      if (soundOn) playChime();
      setToast("Gift placed under the tree!");
      setTimeout(() => setToast(""), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (notFound) {
    return (
      <main className="recover">
        <header className="topbar">
          <Link className="wordmark" aria-label={`${SITE_NAME}, home`} href="/">
            {SITE_NAME}
          </Link>
        </header>
        <div className="recover__body" style={{ paddingTop: 100 }}>
          <h1 className="recover__title">Tree not found</h1>
          <p className="recover__lede">
            We couldn&apos;t find a tree with code <strong>{code}</strong>.
          </p>
          <Link href="/" className="btn btn--pino">
            Back to home
          </Link>
        </div>
      </main>
    );
  }

  if (!tree) {
    return (
      <main className="tree">
        <header className="topbar">
          <Link className="wordmark" aria-label={`${SITE_NAME}, home`} href="/">
            {SITE_NAME}
          </Link>
        </header>
        <div className="stage-wrap" aria-hidden="true">
          <div className="stage-loading" aria-hidden="true">
            <span className="lg-tree">
              <i className="lg lg-base" />
              <i className="lg lg-t1" />
              <i className="lg lg-t2" />
              <i className="lg lg-t3" />
              <i className="lg lg-t4" />
              <i className="lg lg-star" />
            </span>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={`tree ${nightMode ? "is-night" : ""}`}>
      <TreeStage
        config={tree}
        mode="tree"
        nightMode={nightMode}
        gifts={tree.gifts.length > 0 ? tree.gifts : undefined}
        onGiftClick={(g) => setSelectedGift(g)}
      />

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
            aria-pressed={soundOn}
            aria-label={soundOn ? "Mute" : "Play music box"}
            onClick={handleToggleSound}
          >
            {soundOn ? <SoundOnIcon /> : <SoundOffIcon />}
          </button>
        </div>
      </header>

      {toast && (
        <div className="toast-slot" role="status" aria-live="polite">
          <div className="toast">{toast}</div>
        </div>
      )}

      <aside className="tree__panel">
        <div className="tree__cartela cartela">
          <h1 className="cartela__title tree__title">{tree.name}&apos;s tree</h1>
          <p style={{ margin: 0 }}>
            <span className="tree__count num">{tree.gifts.length}</span>{" "}
            {tree.gifts.length === 1 ? "gift & message" : "gifts & messages"} under the tree
          </p>

          {tree.isOwner && (
            countdown.isChristmas ? (
              <p className="hint" style={{ marginTop: 6, color: "var(--pino)", fontWeight: 600 }}>
                It&apos;s December 25 — click any gift box to open!
              </p>
            ) : (
              <div className="countdown" aria-label="Countdown to December 25">
                <div className="countdown__cell">
                  <span className="countdown__num">{String(countdown.days).padStart(2, "0")}</span>
                  <span className="countdown__lbl">Days</span>
                </div>
                <div className="countdown__cell">
                  <span className="countdown__num">{String(countdown.hours).padStart(2, "0")}</span>
                  <span className="countdown__lbl">Hrs</span>
                </div>
                <div className="countdown__cell">
                  <span className="countdown__num">{String(countdown.minutes).padStart(2, "0")}</span>
                  <span className="countdown__lbl">Min</span>
                </div>
                <div className="countdown__cell">
                  <span className="countdown__num">{String(countdown.seconds).padStart(2, "0")}</span>
                  <span className="countdown__lbl">Sec</span>
                </div>
              </div>
            )
          )}
        </div>

        {showKeyCard && tree.accessCode && (
          <dl className="keycard">
            <div className="keycard__row" style={{ textAlign: "left", gap: 6 }}>
              <dt className="keycard__label">1. Link for your friends (to leave gifts)</dt>
              <dd className="note__link" style={{ fontSize: 12 }}>
                {friendsUrl}
              </dd>
              <button
                type="button"
                className="btn btn--ghost btn--sm btn--block"
                onClick={handleCopyFriends}
              >
                <LinkIcon />
                <span>{copiedFriends ? "Friends link copied!" : "Copy friends link"}</span>
              </button>
            </div>

            <div className="keycard__row keycard__row--tree" style={{ gridTemplateColumns: "1fr", gap: 6 }}>
              <dt className="keycard__label">
                2. Your private link (save it to read gifts on Dec 25)
              </dt>
              <dd className="note__link" style={{ fontSize: 12 }}>
                {privateUrl}
              </dd>
              <button
                type="button"
                className="btn btn--pino btn--sm btn--block"
                onClick={handleCopyPrivate}
              >
                <LinkIcon />
                <span>{copiedPrivate ? "Private link copied!" : "Copy my private link"}</span>
              </button>
            </div>

            <div className="keycard__row keycard__row--tree">
              <dt className="keycard__label">Secret access code</dt>
              <dd className="keycard__tree">{tree.accessCode}</dd>
            </div>
          </dl>
        )}

        <div className="tree__actions">
          <button
            type="button"
            className="btn btn--pino"
            onClick={() => setGiftOpen(true)}
          >
            Leave a gift
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={handleCopyFriends}
          >
            <LinkIcon />
            <span>{copiedFriends ? "Friends link copied!" : "Copy friends link"}</span>
          </button>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() =>
              downloadStoryCard({
                siteName: SITE_NAME,
                treeName: tree.name,
                glaze: tree.glaze,
                shareUrl: friendsUrl,
                code: tree.code,
              })
            }
          >
            Download Story card
          </button>
          {showKeyCard && (
            <button
              type="button"
              className="text-link"
              onClick={() => setShowKeyCard(false)}
            >
              Hide links &amp; code
            </button>
          )}
        </div>
      </aside>

      {giftOpen && (
        <>
          <div className="sheet-overlay" onClick={() => setGiftOpen(false)} aria-hidden="true" />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="leave-gift-title"
            className="sheet sheet--bottom sheet--enter"
          >
            <div className="sheet__grip" />
            <div className="sheet__head">
              <div>
                <h2 id="leave-gift-title" className="sheet__title">
                  Leave a gift
                </h2>
                <p className="sheet__step">Write a message for {tree.name}. It opens on December 25.</p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setGiftOpen(false)}
                aria-label="Close"
              >
                <CloseIcon />
              </button>
            </div>
            <form className="enter-form" onSubmit={handleLeaveGift}>
              <fieldset className="group">
                <legend className="group__label">
                  <span>Gift wrap</span>
                  <span className="group__value">{selectedWrap.label}</span>
                </legend>
                <div className="swatches">
                  {GIFT_WRAPS.map((wrap) => (
                    <label
                      key={wrap.id}
                      className="swatch"
                      style={{ "--c": wrap.color } as React.CSSProperties}
                      title={wrap.label}
                    >
                      <input
                        type="radio"
                        name="gift-wrap"
                        value={wrap.id}
                        checked={selectedWrap.id === wrap.id}
                        onChange={() => setSelectedWrap(wrap)}
                        aria-label={wrap.label}
                      />
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="field">
                <span className="field__label">From</span>
                <input
                  type="text"
                  className="input"
                  placeholder="Your name"
                  value={fromName}
                  onChange={(e) => setFromName(e.target.value)}
                />
              </label>
              <label className="field">
                <span className="field__label">Message</span>
                <textarea
                  className="input"
                  placeholder="Write something nice..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </label>
              <button type="submit" className="btn btn--pino btn--block" disabled={submitting}>
                {submitting ? "Placing gift..." : "Place gift under tree"}
              </button>
            </form>
          </div>
        </>
      )}

      {selectedGift && (
        <div className="letter-scrim" onClick={() => setSelectedGift(null)}>
          <div className="letter" onClick={(e) => e.stopPropagation()}>
            <div className="wax-seal" aria-hidden="true">
              <HeartIcon />
            </div>
            {tree.isOwner ? (
              <>
                <p className="letter__text">{selectedGift.message}</p>
                <p className="hint" style={{ marginBottom: 20, fontStyle: "italic", fontFamily: "var(--font-display)", fontSize: 16 }}>
                  With love, {selectedGift.from}
                </p>
              </>
            ) : (
              <p className="letter__text">
                This gift is from {selectedGift.from}. Only {tree.name} can open it with their private link.
              </p>
            )}
            <button
              type="button"
              className="btn btn--pino"
              onClick={() => setSelectedGift(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

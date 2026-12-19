"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { SITE_NAME, getSiteOrigin } from "@/components/sites/abeto/siteConfig";
import { useSiteHost } from "@/components/sites/abeto/useSiteHost";
import type { SavedTree } from "@/components/sites/abeto/types";
import { LinkIcon } from "@/components/sites/abeto/Icons";

const emptySubscribe = () => () => {};
const getStorageSnapshot = () =>
  typeof window !== "undefined" ? window.localStorage.getItem("abeto_trees_v1") : null;
const getServerSnapshot = () => null;

export default function CodigoPage() {
  const rawStorage = useSyncExternalStore(emptySubscribe, getStorageSnapshot, getServerSnapshot);
  const [copied, setCopied] = useState(false);

  const trees = useMemo<SavedTree[]>(() => {
    if (!rawStorage) return [];
    try {
      const all = JSON.parse(rawStorage) as Record<string, SavedTree>;
      return Object.values(all).filter((t) => Boolean(t.accessCode));
    } catch {
      return [];
    }
  }, [rawStorage]);

  const handleCopyLink = () => {
    const url = `${getSiteOrigin()}/codigo`;
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const displayHost = useSiteHost();

  return (
    <div className="recover">
      <header className="topbar">
        <Link className="wordmark" aria-label={`${SITE_NAME}, home`} href="/">
          {SITE_NAME}
        </Link>
        <div className="topbar__end">
          <span className="lang-toggle" style={{ cursor: "default" }}>
            EN
          </span>
        </div>
      </header>

      <main className="recover__body">
        <h1 className="recover__title">Your access code</h1>
        <p className="recover__lede">
          It&apos;s saved in the browser where you made your tree: Instagram&apos;s, TikTok&apos;s,
          Safari or Chrome. If that was here, it shows up below.
        </p>

        {trees.length > 0 ? (
          <div className="recover__found">
            {trees.map((t) => (
              <div key={t.code} className="recover__tree">
                <div className="recover__tree-head">
                  <h2 className="recover__name">{t.name}&apos;s tree</h2>
                  <p className="recover__meta">{displayHost}/a/{t.code}</p>
                </div>
                <dl className="keycard">
                  <div className="keycard__row">
                    <dt className="keycard__label">Access code</dt>
                    <dd className="keycard__access">{t.accessCode}</dd>
                  </div>
                </dl>
                <div className="recover__actions">
                  <Link
                    href={`/a/${t.code}?key=${encodeURIComponent(t.accessCode)}`}
                    className="btn btn--pino btn--block"
                  >
                    Open my tree
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="recover__none">
            <h2 className="cartela__title" style={{ fontStyle: "normal", fontSize: 22 }}>
              There&apos;s no tree of yours in this browser
            </h2>
            <p className="recover__status">
              Your code is in the app where you made your tree. Do this on the phone where you made
              it:
            </p>
            <ol className="recover__steps">
              <li>
                <span>Copy this link.</span>
                <div className="recover__link">{displayHost}/codigo</div>
                <button
                  type="button"
                  className="btn btn--ghost btn--block"
                  onClick={handleCopyLink}
                >
                  <LinkIcon />
                  <span>{copied ? "Copied!" : "Copy this link"}</span>
                </button>
              </li>
              <li>
                <span>Open it inside the app where you made your tree:</span>
                <ul className="recover__where">
                  <li>
                    <strong>Instagram:</strong> send it to yourself in an Instagram message and tap
                    it there.
                  </li>
                  <li>
                    <strong>TikTok:</strong> paste it in a TikTok message and tap it there.
                  </li>
                  <li>
                    <strong>Safari or Chrome:</strong> paste it in the address bar.
                  </li>
                </ul>
              </li>
            </ol>
          </div>
        )}

        <div className="recover__elsewhere">
          <h3 className="recover__subtitle">Other places it might be</h3>
          <p className="recover__aside">
            In your photos: the &quot;{SITE_NAME.toLowerCase()}-my-code&quot; image or a screenshot. And in your email,
            if you sent it to yourself (&quot;My {SITE_NAME} code&quot;).
          </p>
          <p className="recover__noway">
            If it isn&apos;t in any of those places, <strong>there&apos;s no way to get it back</strong>.
          </p>
        </div>

        <section className="codes">
          <h2 className="codes__title">What each code is</h2>
          <dl className="codes__list">
            <div className="codes__item">
              <dt className="codes__name">Tree code</dt>
              <dd className="codes__sample">
                <span className="anatomy">
                  <span className="anatomy__host">{displayHost}/a/</span>
                  <span className="anatomy__id">k7qm2x</span>
                </span>
              </dd>
              <dd className="codes__what">
                6 letters and numbers at the end of your link. Public — share it so friends can leave
                you gifts.
              </dd>
            </div>
            <div className="codes__item">
              <dt className="codes__name">Access code</dt>
              <dd className="codes__sample--key">ABCD-EFGH</dd>
              <dd className="codes__what">
                8 letters and numbers. Secret — only you use it to read your messages.
              </dd>
            </div>
          </dl>
        </section>

        <Link href="/" className="text-link recover__back">
          Back to home
        </Link>
      </main>
    </div>
  );
}

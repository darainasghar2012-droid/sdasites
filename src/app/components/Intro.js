"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const introKey = "sdasites-intro-seen";
const introListeners = new Set();
let shouldShowIntro;

function subscribeToIntro(listener) {
  introListeners.add(listener);
  return () => introListeners.delete(listener);
}

function getIntroSnapshot() {
  if (shouldShowIntro === undefined) {
    shouldShowIntro = window.localStorage.getItem(introKey) !== "seen";
  }
  return shouldShowIntro;
}

function getServerSnapshot() {
  return false;
}

function completeIntro() {
  window.localStorage.setItem(introKey, "seen");
  shouldShowIntro = false;
  introListeners.forEach((listener) => listener());
}

export default function Intro() {
  const firstVisit = useSyncExternalStore(subscribeToIntro, getIntroSnapshot, getServerSnapshot);
  const [closing, setClosing] = useState(false);
  const skipButton = useRef(null);

  useEffect(() => {
    if (!firstVisit) return undefined;
    const previousOverflow = document.body.style.overflow;
    skipButton.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [firstVisit]);

  useEffect(() => {
    if (!firstVisit) return undefined;
    window.localStorage.setItem(introKey, "seen");
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 350 : 2300;
    const timer = window.setTimeout(() => setClosing(true), duration);
    return () => window.clearTimeout(timer);
  }, [firstVisit]);

  useEffect(() => {
    if (!firstVisit || !closing) return undefined;
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 50 : 450;
    const timer = window.setTimeout(completeIntro, duration);
    return () => window.clearTimeout(timer);
  }, [firstVisit, closing]);

  useEffect(() => {
    if (!firstVisit) return undefined;
    function onKeyDown(event) {
      if (event.key === "Escape") setClosing(true);
      if (event.key === "Tab") {
        event.preventDefault();
        skipButton.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [firstVisit]);

  if (!firstVisit) return null;

  return (
    <div
      className={`studio-intro${closing ? " is-closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to SDASites"
    >
      <div className="studio-intro-content">
        <p className="studio-intro-label">Independent digital design & development</p>
        <div className="studio-intro-wordmark" aria-label="SDASites">
          SDA<span>Sites</span>
        </div>
        <h2>Make your first<br /><em>impression</em> matter.</h2>
        <div className="studio-intro-rule" aria-hidden="true"><span /></div>
        <p className="studio-intro-foot">Strategy. Design. Development.</p>
      </div>
      <button ref={skipButton} className="studio-intro-skip" type="button" onClick={() => setClosing(true)}>
        Skip intro <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}

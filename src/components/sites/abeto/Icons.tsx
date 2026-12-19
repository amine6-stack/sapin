import React from "react";
import type { BaublesId, LightsId, TopperId } from "./types";

export function HelpIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" />
    </svg>
  );
}

export function SoundOffIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M155.51,24.81a8,8,0,0,0-8.42.88L77.25,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V32A8,8,0,0,0,155.51,24.81ZM32,96H72v64H32ZM144,207.64,88,164.09V91.91l56-43.55Zm101.66-61.3a8,8,0,0,1-11.32,11.32L216,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32L204.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L216,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L227.31,128Z" />
    </svg>
  );
}

export function SoundOnIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M155.51,24.81a8,8,0,0,0-8.42.88L77.25,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V32A8,8,0,0,0,155.51,24.81ZM32,96H72v64H32ZM144,207.64,88,164.09V91.91l56-43.55Zm54-106.08a40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.58,24,24,0,0,0,0-31.72,8,8,0,0,1,12-10.58ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z" />
    </svg>
  );
}

export function KeyIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M216.57,39.43A80,80,0,0,0,83.91,120.78L28.69,176A15.86,15.86,0,0,0,24,187.31V216a16,16,0,0,0,16,16H72a8,8,0,0,0,8-8V208H96a8,8,0,0,0,8-8V184h16a8,8,0,0,0,5.66-2.34l9.56-9.57A79.73,79.73,0,0,0,160,176h.1A80,80,0,0,0,216.57,39.43ZM224,98.1c-1.09,34.09-29.75,61.86-63.89,61.9H160a63.7,63.7,0,0,1-23.65-4.51,8,8,0,0,0-8.84,1.68L116.69,168H96a8,8,0,0,0-8,8v16H72a8,8,0,0,0-8,8v16H40V187.31l58.83-58.82a8,8,0,0,0,1.68-8.84A63.72,63.72,0,0,1,96,95.92c0-34.14,27.81-62.8,61.9-63.89A64,64,0,0,1,224,98.1ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z" />
    </svg>
  );
}

export function HeartIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
    </svg>
  );
}

export function ChevronDownIcon() {
  return (
    <svg className="help__chev" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
    </svg>
  );
}

export function LinkIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M137.54,186.36a8,8,0,0,1,0,11.31l-9.94,10a56,56,0,0,1-79.22-79.27l24.12-24.12a56,56,0,0,1,76.81-2.28,8,8,0,1,1-10.64,12,40,40,0,0,0-54.85,1.63L59.7,139.72a40,40,0,0,0,56.58,56.58l9.94-9.94A8,8,0,0,1,137.54,186.36Zm70.08-138a56.08,56.08,0,0,0-79.22,0l-9.94,9.95a8,8,0,0,0,11.32,11.31l9.94-9.94a40,40,0,0,1,56.58,56.58L172.18,140.4a40,40,0,0,1-54.85,1.63,8,8,0,1,0-10.64,12,56,56,0,0,0,76.81-2.28l24.12-24.12A56.08,56.08,0,0,0,207.62,48.38Z" />
    </svg>
  );
}

export function MoonIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z" />
    </svg>
  );
}

export function SunIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z" />
    </svg>
  );
}

export function TopperPreviewIcon({ topper }: { topper: TopperId }) {
  switch (topper) {
    case "star":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <polygon points="12 2.5 14.9 8.5 21.5 9.4 16.7 14 17.9 20.5 12 17.4 6.1 20.5 7.3 14 2.5 9.4 9.1 8.5 12 2.5" />
        </svg>
      );
    case "diamond":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <polygon points="12 2 18 12 12 22 6 12" />
        </svg>
      );
    case "heart":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M12 20.5s-7-4.5-9-9.2C1.6 8 3.8 4.5 7.2 4.5c2 0 3.7 1.1 4.8 2.7 1.1-1.6 2.8-2.7 4.8-2.7 3.4 0 5.6 3.5 4.2 6.8-2 4.7-9 9.2-9 9.2z" />
        </svg>
      );
    case "moon":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z" />
        </svg>
      );
    case "flower":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="2.5" />
          <circle cx="12" cy="6.5" r="2.4" />
          <circle cx="17.2" cy="10.2" r="2.4" />
          <circle cx="15.2" cy="16.4" r="2.4" />
          <circle cx="8.8" cy="16.4" r="2.4" />
          <circle cx="6.8" cy="10.2" r="2.4" />
        </svg>
      );
  }
}

export function LightsPreviewIcon({ lights }: { lights: LightsId }) {
  if (lights === "warm") {
    return (
      <svg width="36" height="18" viewBox="0 0 36 18" fill="none" aria-hidden="true">
        <path d="M2 5 Q18 13 34 5" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
        <circle cx="7" cy="7.5" r="2.4" fill="#f7d37e" />
        <circle cx="18" cy="9.5" r="2.4" fill="#f7d37e" />
        <circle cx="29" cy="7.5" r="2.4" fill="#f7d37e" />
      </svg>
    );
  }
  if (lights === "colorful") {
    return (
      <svg width="36" height="18" viewBox="0 0 36 18" fill="none" aria-hidden="true">
        <path d="M2 5 Q18 13 34 5" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
        <circle cx="7" cy="7.5" r="2.4" fill="#cf4a3c" />
        <circle cx="18" cy="9.5" r="2.4" fill="#e5b84b" />
        <circle cx="29" cy="7.5" r="2.4" fill="#4f82b8" />
      </svg>
    );
  }
  return (
    <svg width="36" height="18" viewBox="0 0 36 18" fill="none" aria-hidden="true">
      <path d="M2 5 Q18 13 34 5" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
      <circle cx="7" cy="7.5" r="2.2" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="18" cy="9.5" r="2.2" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="29" cy="7.5" r="2.2" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function BaublesPreviewIcon({ baubles }: { baubles: BaublesId }) {
  if (baubles === "glass") {
    return (
      <svg width="20" height="22" viewBox="0 0 20 22" fill="none" aria-hidden="true">
        <rect x="8.2" y="2" width="3.6" height="2.4" rx="0.8" fill="currentColor" fillOpacity="0.7" />
        <circle cx="10" cy="12" r="6.5" fill="#9e3326" />
        <circle cx="7.8" cy="9.6" r="1.4" fill="#ffffff" fillOpacity="0.55" />
      </svg>
    );
  }
  if (baubles === "vintage") {
    return (
      <svg width="20" height="22" viewBox="0 0 20 22" fill="none" aria-hidden="true">
        <rect x="8.2" y="2" width="3.6" height="2.4" rx="0.8" fill="currentColor" fillOpacity="0.7" />
        <path d="M10 5.5 C13.5 7 15.5 10 10 18.5 C4.5 10 6.5 7 10 5.5Z" fill="#c79e4f" />
      </svg>
    );
  }
  if (baubles === "ceramic") {
    return (
      <svg width="20" height="22" viewBox="0 0 20 22" fill="none" aria-hidden="true">
        <rect x="8.2" y="2" width="3.6" height="2.4" rx="0.8" fill="currentColor" fillOpacity="0.7" />
        <circle cx="10" cy="12" r="6.5" fill="#e5e2d7" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.35" />
      </svg>
    );
  }
  return (
    <svg width="20" height="22" viewBox="0 0 20 22" fill="none" aria-hidden="true">
      <rect x="8.2" y="2" width="3.6" height="2.4" rx="0.8" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="10" cy="12" r="6.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

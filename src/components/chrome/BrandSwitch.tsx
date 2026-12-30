"use client";

import { useSyncExternalStore } from "react";
import { BRAND_KEY, type Brand } from "@/lib/brand";
import styles from "./brandSwitch.module.css";

const OPTIONS: readonly { id: Brand; label: string }[] = [
  { id: "initials", label: "Iniciales" },
  { id: "perilla", label: "Perilla" },
];

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-brand"] });
  return () => observer.disconnect();
};
const read = () => document.documentElement.dataset.brand as Brand;

/** For the preview only, while the two versions are compared: it changes one for the other in place. */
export function BrandSwitch() {
  const brand = useSyncExternalStore<Brand>(subscribe, read, () => "initials");
  return (
    <div role="group" aria-label="Versión" className={styles.switch}>
      {OPTIONS.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          aria-pressed={brand === id}
          onClick={() => {
            document.documentElement.dataset.brand = id;
            try {
              localStorage.setItem(BRAND_KEY, id);
            } catch {
              // Without storage the choice lasts until the next load.
            }
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

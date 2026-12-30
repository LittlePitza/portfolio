"use client";

import { useCopyText } from "@/components/ui/useCopyText";
import styles from "./site.module.css";

/** What Perilla points at on the Contact page. */
export const EMAIL_ID = "email";

interface Props {
  email: string;
  labels: { copy: string; copied: string; copyFailed: string };
}

/** The address, which opens the visitor's mail, and a button that copies it. */
export function ContactEmail({ email, labels }: Props) {
  const { status, copy } = useCopyText(email);
  const said = status === "copied" ? labels.copied : status === "failed" ? labels.copyFailed : "";
  return (
    <p className={styles.email}>
      <a id={EMAIL_ID} href={`mailto:${email}`} className={styles.mail}>
        {email}
      </a>
      <button type="button" onClick={() => void copy()} className={styles.copy}>
        {said || labels.copy}
      </button>
      <span role="status" className="sr-only">
        {said}
      </span>
    </p>
  );
}

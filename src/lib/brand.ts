/** The two versions of the character that are being compared. The one that is not chosen goes. */
export type Brand = "initials" | "perilla";

export const BRAND_KEY = "brand";

/** Whether this build shows the control that changes one for the other: never on the public site. */
export const comparesBrands = process.env.VERCEL_ENV !== "production";

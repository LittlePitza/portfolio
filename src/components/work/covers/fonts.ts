import { Poppins, Space_Grotesk } from "next/font/google";

/*
 * The apps' own typefaces, used only inside their covers. None of them is
 * preloaded: a browser fetches a face when a cover actually draws text in it,
 * so a page never pays for a font it does not show. Apps that ship Geist or a
 * system face borrow the site's fonts instead of adding one.
 */

/** TI Hub. */
export const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", preload: false });

/** The marketplace's display face. */
export const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], display: "swap", preload: false });

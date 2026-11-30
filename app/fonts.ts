import { Inconsolata } from "next/font/google";

/*
 * Site text is set in Helvetica (system font stack, see --ff-helvetica in globals.css).
 * The homepage hero keeps the original Wix fonts, declared in app/fonts.css.
 * next/font is only used for Inconsolata (code blocks inside blog posts).
 */
export const mono = Inconsolata({
  weight: ["400"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-mono",
  display: "swap",
});

export const fontVariables = mono.variable;

import { WHATSAPP } from "./data.js";

export const $ = (s) => document.querySelector(s);
export const $$ = (s) => [...document.querySelectorAll(s)];
export const wa = (t) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;

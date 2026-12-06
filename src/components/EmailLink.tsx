"use client";

import EnvelopeIcon from "@heroicons/react/24/solid/EnvelopeIcon";

/**
 * The address is put together only when someone clicks, so it never appears
 * whole in the page's HTML or its scripts, which is where scrapers harvest
 * addresses from. Kept in pieces and reversed so a minifier can't fold it back
 * into one string at build time: after changing this, grep `out/` for "@" to
 * check it's still in pieces.
 */
const PIECES = ["dev", "waqasali", "me"];

const address = () => {
  const [user, domain, tld] = [...PIECES].reverse();
  return [user, [domain, tld].join(".")].join(String.fromCharCode(64));
};

export const EmailLink: React.FC<{ text: string }> = ({ text }) => (
  <button
    type="button"
    className="flex cursor-pointer"
    onClick={() => {
      window.location.href = `mailto:${address()}`;
    }}
  >
    <EnvelopeIcon className="w-4 mr-2" />
    <span>{text}</span>
  </button>
);

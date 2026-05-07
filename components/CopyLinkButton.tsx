"use client";

import { useState } from "react";

export default function CopyLinkButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      onClick={handleCopy}
      className="text-orange hover:text-orange-dark transition-colors duration-150 underline underline-offset-2 cursor-pointer"
    >
      {copied ? "Copied!" : "Copy link"}
    </button>
  );
}

import React from "react";

interface BrandLogoProps {
  dark?: boolean;
}

/** "SOLERNA" word mark: the O is a watch dial with the sun in its centre */
export default function BrandLogo({ dark = false }: BrandLogoProps) {
  return (
    <span className={`aw-logo${dark ? " dark" : ""}`} role="img" aria-label="Solerna">
      S<span className="dial" />
      LERNA
    </span>
  );
}

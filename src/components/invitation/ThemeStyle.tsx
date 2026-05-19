"use client";

interface ThemeStyleProps {
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  template: string;
}

const templateClassMap: Record<string, string> = {
  "luxury-arabic": "theme-luxury-arabic",
  "modern-minimal": "theme-modern-minimal",
  "floral-romantic": "theme-floral-romantic",
};

export function ThemeStyle({
  primaryColor,
  secondaryColor,
  fontFamily,
  template,
}: ThemeStyleProps) {
  const templateClass = templateClassMap[template] || "theme-luxury-arabic";

  const bgClass = template === "luxury-arabic"
    ? "bg-[#faf5eb]"
    : template === "modern-minimal"
      ? "bg-white"
      : "bg-pink-50";

  const ornamentSymbol =
    template === "luxury-arabic"
      ? "✦"
      : template === "floral-romantic"
        ? "✿"
        : "◆";

  return (
    <>
      <style>{`
        :root {
          --invitation-primary: ${primaryColor};
          --invitation-secondary: ${secondaryColor};
          --invitation-font: ${fontFamily};
        }
        .invitation-page {
          font-family: ${fontFamily}, serif;
          background-color: ${bgClass};
        }
        .invitation-page .text-primary-inv {
          color: ${primaryColor};
        }
        .invitation-page .text-secondary-inv {
          color: ${secondaryColor};
        }
        .invitation-page .bg-primary-inv {
          background-color: ${primaryColor};
        }
        .invitation-page .border-primary-inv {
          border-color: ${primaryColor};
        }
        .invitation-page .ornament {
          color: ${primaryColor}33;
        }
      `}</style>
      <span className="hidden" data-ornament={ornamentSymbol} />
    </>
  );
}

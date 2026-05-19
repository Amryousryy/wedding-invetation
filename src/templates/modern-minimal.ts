import type { InvitationTheme } from "@/types/invitation";

export const modernMinimalTheme: InvitationTheme = {
  template: "modern-minimal",
  primaryColor: "#1a1a2e",
  secondaryColor: "#d4a574",
  fontFamily: "sans-serif",
};

export const modernMinimalStyles = {
  container: "bg-white text-foreground",
  heading: "font-sans text-5xl md:text-6xl font-light tracking-tight",
  accent: "text-accent",
  ornament: "text-muted/20 text-2xl",
  divider: "border-muted/20",
  button: "bg-foreground text-white hover:bg-foreground/90",
};

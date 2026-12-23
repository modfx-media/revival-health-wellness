import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";

export function OndaEyebrow({
  children,
  align = "center",
  tone = "light",
}: {
  children: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  return (
    <div
      className={`flex items-center ${
        align === "center" ? "justify-center" : ""
      }`}
    >
      <span
        className={`text-tagline inline-flex items-center gap-2 rounded-full border border-revival-gold/30 px-4 py-1.5 text-xs text-revival-gold shadow-sm backdrop-blur ${
          tone === "dark" ? "bg-white/[0.06]" : "bg-white/70"
        }`}
      >
        <Sparkles className="h-3.5 w-3.5" />
        {children}
      </span>
    </div>
  );
}

export function OndaHeading({
  children,
  tone = "light",
  className = "",
  as: Tag = "h2",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  as?: "h2" | "h3";
}) {
  const color = tone === "dark" ? "text-white" : "text-revival-dark";
  return (
    <Tag
      className={`font-heading leading-[1.08] ${color} ${className}`}
      style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)", letterSpacing: "-0.015em" }}
    >
      {children}
    </Tag>
  );
}

export function GoldItalic({ children }: { children: ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-[#8a5a2b] via-revival-gold to-[#e8d5b0] bg-clip-text italic text-transparent">
      {children}
    </span>
  );
}

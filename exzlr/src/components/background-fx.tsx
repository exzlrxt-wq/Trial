"use client";

export function BackgroundFX() {
  const pinkBlob = "radial-gradient(circle at 30% 30%, rgba(236,72,153,0.15), transparent 60%)";
  const blueBlob = "radial-gradient(circle at 70% 70%, rgba(59,130,246,0.15), transparent 60%)";

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-20 -left-20 h-[320px] w-[320px] rounded-full blur-2xl opacity-60"
        style={{ background: pinkBlob }}
      />
      <div
        aria-hidden
        className="absolute -bottom-20 -right-20 h-[360px] w-[360px] rounded-full blur-2xl opacity-60"
        style={{ background: blueBlob }}
      />
    </div>
  );
}

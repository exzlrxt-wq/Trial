export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/25">
      <div className="h-10 w-10 rounded-lg bg-white/30 animate-pulse" />
    </div>
  );
}

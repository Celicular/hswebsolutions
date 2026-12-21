'use client';

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20">
      <div className="h-10 w-10 rounded-full border-4 border-line-strong border-t-loud animate-spin" />
      <p className="text-sm text-ink-muted">Loading...</p>
    </div>
  );
}

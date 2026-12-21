export default function LoadingSpinner() {
  return (
    <span className="inline-flex items-center justify-center">
      <span className="h-4 w-4 rounded-full border-2 border-loud-ink/30 border-t-loud-ink animate-spin" />
    </span>
  );
}

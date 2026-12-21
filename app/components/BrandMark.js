export default function BrandMark({ size = 34 }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5"
      style={{ width: size, height: size }}
    >
      <img
        src="/logo.png"
        alt="HS Web Solutions logo"
        className="h-full w-full object-contain"
      />
    </span>
  );
}

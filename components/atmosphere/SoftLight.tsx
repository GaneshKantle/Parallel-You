export function SoftLight() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="animate-drift absolute left-1/2 top-[18%] h-[55vmax] w-[55vmax] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(216,199,163,0.14) 0%, rgba(216,199,163,0.04) 32%, transparent 68%)",
        }}
      />
    </div>
  );
}

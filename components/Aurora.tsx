export default function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="aurora-blob animate-aurora"
        style={{ width: 480, height: 480, top: -120, left: -80, background: "#4F46E5" }}
      />
      <div
        className="aurora-blob animate-aurora"
        style={{ width: 420, height: 420, top: 120, right: -100, background: "#7C3AED", animationDelay: "2s" }}
      />
      <div
        className="aurora-blob animate-aurora"
        style={{ width: 360, height: 360, bottom: -120, left: "40%", background: "#06B6D4", animationDelay: "4s" }}
      />
    </div>
  );
}

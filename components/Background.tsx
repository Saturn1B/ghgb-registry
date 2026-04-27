export function Background() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.22),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(220,38,38,0.28),transparent_30%)]" />

      <div className="absolute left-0 right-0 top-0 h-[2150px] overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "linear-gradient(to bottom, black 0%, black 72%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 72%, transparent 100%)",
          }}
        />
      </div>

      <div
        className="absolute left-[-180px] top-10 hidden h-[900px] w-[900px] lg:block"
        style={{
          maskImage:
            "radial-gradient(circle at center, black 0%, black 50%, rgba(0,0,0,0.65) 65%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black 0%, black 50%, rgba(0,0,0,0.65) 65%, transparent 85%)",
        }}
      >
        <img
          src="/assets/proton-blueprint.jpeg"
          alt=""
          className="h-full w-full object-cover opacity-[0.14] mix-blend-screen"
        />
      </div>

      <div className="absolute left-0 top-0 hidden h-[950px] w-[60vw] bg-gradient-to-r from-[#070b09]/35 via-transparent to-[#070b09]/65 lg:block" />

      <div className="absolute left-0 top-0 hidden h-[950px] w-[60vw] bg-gradient-to-b from-[#070b09]/30 via-transparent to-[#070b09]/80 lg:block" />

      <div className="absolute left-10 top-28 h-48 w-48 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="absolute right-20 top-44 h-56 w-56 rounded-full bg-red-600/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-[45vh] w-full bg-gradient-to-t from-[#070b09] via-[#070b09]/80 to-transparent" />
    </div>
  );
}
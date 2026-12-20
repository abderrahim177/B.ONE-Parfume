
export default function Marquee() {
  const items = [
    "مسك هدية مع كل عطر",
    "التوصيل لجميع المدن",
    "So unique, so mine",
    "B.ONE PARFUMS",
  ];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-[#C6A15B]/45 bg-[#0A3A32] text-[#F5EFE1]/[.92]"
    >
      <div
        className="flex w-max items-center gap-8 whitespace-nowrap py-[13px]
          font-['Amiri',serif] text-base tracking-[.05em]
          motion-safe:animate-[slide_36s_linear_infinite]"
      >
        {[...items, ...items].map((item, index) => (
          <span key={index} className="flex items-center gap-8">
            {item}
            <span className="text-[9px] text-[#C6A15B]">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

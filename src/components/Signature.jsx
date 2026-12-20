
export default function Signature() {
  return (
    <section
      aria-label="توقيع العلامة"
      className="relative isolate overflow-hidden bg-[#0A3A32] py-[clamp(46px,6vw,74px)]
        before:absolute before:inset-0 before:-z-10
        before:bg-[url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2770%27 height=%2770%27%3E%3Cpath d=%27M35 8l7 14 14 7-14 7-7 14-7-14-14-7 14-7z%27 fill=%27none%27 stroke=%27%23E3C88E%27 stroke-width=%27.6%27 opacity=%27.3%27/%3E%3C/svg%3E')]
        before:opacity-70"
    >
      <div className="relative mx-auto flex w-full max-w-[1180px] flex-col
        items-center px-[clamp(18px,4vw,40px)] text-center">

        <span className="h-px w-[min(260px,60%)] bg-gradient-to-r from-transparent via-[#C6A15B]/85 to-transparent" />

        <p className="mt-[18px] font-['Great_Vibes',cursive] text-[clamp(52px,7.5vw,92px)] leading-[1.05] text-[#EFD9A6]">
          B.One
        </p>

        <p className="mt-[6px] font-['Cormorant_Garamond',serif] text-[clamp(12px,1.5vw,16px)] tracking-[.55em] text-[#EFD9A6]">
          PARFUMS
        </p>

        <p className="my-[14px] mb-[18px] font-['Cormorant_Garamond',serif] text-[clamp(13px,1.5vw,17px)] italic tracking-[.22em] text-[#F5EFE1]/[.78]">
          So unique, so mine
        </p>

        <span className="h-px w-[min(260px,60%)] bg-gradient-to-r from-transparent via-[#C6A15B]/85 to-transparent" />
      </div>
    </section>
  );
}


import { useState } from "react";

const products = [
  { id: 1, name: "عطر رجالي", oldPrice: 200, price: 49, label: "الأكثر طلباً" },
  { id: 2, name: "عطر نسائي", oldPrice: 200, price: 49, label: "اختيار أنيق" },
  { id: 3, name: "Pack رجالي", oldPrice: 400, price: 299, label: "عرض مميز" },
  { id: 4, name: "Pack نسائي", oldPrice: 400, price: 299, label: "عرض مميز" },
];

export default function OrderSection() {
  const [selectedProduct, setSelectedProduct] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");

  const product = products.find((item) => item.id === selectedProduct);

  const handleOrder = (event) => {
    event.preventDefault();

    const message = `
السلام عليكم، أرغب في تقديم طلب من B.ONE PARFUMS 🌸

الاسم الكامل: ${name}
رقم الهاتف: ${phone}
المدينة: ${city}

المنتج: ${product.name}
الثمن: ${product.price} DH
الكمية: ${quantity}
المجموع: ${product.price * quantity} DH

شكراً لكم.
`;

    window.open(
      `https://wa.me/212674648849?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="order"
      dir="rtl"
      className="scroll-mt-[100px] w-full bg-[#FBF7EC] px-4 py-8 sm:px-6"
    >
      <div className="mx-auto w-full max-w-[1000px]">

        {/* Heading */}
        <div className="mb-5 text-center">
          <span className="text-[11px] font-bold tracking-[2px] text-[#8E6E2E]">
            B.ONE PARFUMS
          </span>

          <h2 className="mt-1.5 text-xl font-bold text-[#0A3A32] sm:text-2xl">
            اختاري عطرك واطلبي الآن
          </h2>

          <p className="mt-1 text-sm text-[#1B2A26]/65">
            اختاري المنتج المناسب ليك وعمّري معلومات التوصيل
          </p>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 gap-5 border border-[#C6A15B]/35
          bg-white p-4 shadow-[0_15px_40px_-35px_rgba(10,58,50,.4)]
          md:grid-cols-2 md:gap-6 md:p-5">

          {/* Products */}
          <div>
            <div className="mb-3">
              <h3 className="text-base font-bold text-[#0A3A32]">
                اختاري المنتج ديالك
              </h3>
              <p className="mt-1 text-xs text-[#1B2A26]/60">
                ضغطي على المنتج باش تختاريه
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {products.map((item) => {
                const active = selectedProduct === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedProduct(item.id)}
                    className={`flex min-h-[112px] flex-col items-start
                      justify-between border p-3 text-right
                      transition-all duration-300
                      ${
                        active
                          ? "border-[#0A3A32] bg-[#0A3A32] text-[#FBF7EC] shadow-md"
                          : "border-[#C6A15B]/35 bg-[#FBF7EC]/60 text-[#1B2A26] hover:border-[#C6A15B] hover:bg-[#F5EFE1]"
                      }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-[13px] font-bold sm:text-sm">
                        {item.name}
                      </span>

                      <span className={`flex h-[18px] w-[18px] shrink-0
                        items-center justify-center rounded-full border text-[10px]
                        ${
                          active
                            ? "border-[#E3C88E] bg-[#E3C88E] text-[#0A3A32]"
                            : "border-[#C6A15B]/50 text-transparent"
                        }`}
                      >
                        ✓
                      </span>
                    </div>

                    <span className={`text-[11px]
                      ${active ? "text-[#E3C88E]" : "text-[#8E6E2E]"}`}>
                      {item.label}
                    </span>

                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className={`text-[11px] line-through
                        ${active ? "text-white/50" : "text-[#1B2A26]/45"}`}>
                        {item.oldPrice} DH
                      </span>

                      <span className="text-lg font-extrabold">
                        {item.price} DH
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex items-center justify-between
              border-t border-[#C6A15B]/25 pt-3">
              <span className="text-xs text-[#1B2A26]/65">
                المنتج المختار
              </span>
              <span className="text-sm font-bold text-[#0A3A32]">
                {product.name}
              </span>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleOrder}
            className="border-t border-[#C6A15B]/25 pt-5
              md:border-r md:border-t-0 md:pr-6 md:pt-0"
          >
            <div className="mb-3">
              <h3 className="text-base font-bold text-[#0A3A32]">
                معلومات التوصيل
              </h3>
              <p className="mt-1 text-xs text-[#1B2A26]/60">
                عمّري المعلومات باش نوجدو ليك الطلب
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1.5 block text-[13px] font-bold text-[#1B2A26]">
                  الاسم الكامل
                </label>

                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="دخلي الاسم الكامل"
                  className="h-10 w-full border border-[#C6A15B]/35
                    bg-[#FBF7EC]/60 px-3 text-sm outline-none
                    transition focus:border-[#0A3A32] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[13px] font-bold text-[#1B2A26]">
                  رقم الهاتف
                </label>

                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="06XXXXXXXX"
                  className="h-10 w-full border border-[#C6A15B]/35
                    bg-[#FBF7EC]/60 px-3 text-sm outline-none
                    transition focus:border-[#0A3A32] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[13px] font-bold text-[#1B2A26]">
                  المدينة
                </label>

                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="مثلاً: الدار البيضاء"
                  className="h-10 w-full border border-[#C6A15B]/35
                    bg-[#FBF7EC]/60 px-3 text-sm outline-none
                    transition focus:border-[#0A3A32] focus:bg-white"
                />
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-4 flex items-center justify-between
              border border-[#C6A15B]/30 bg-[#FBF7EC]/60 px-3 py-2">
              <span className="text-[13px] font-bold text-[#1B2A26]">
                الكمية
              </span>

              <div className="flex items-center border border-[#C6A15B]/40 bg-white">
                <button
                  type="button"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((v) => Math.max(1, v - 1))}
                  className="h-8 w-8 text-lg text-[#0A3A32]
                    hover:bg-[#F5EFE1] disabled:opacity-30"
                >
                  −
                </button>

                <span className="flex h-8 min-w-9 items-center justify-center
                  border-x border-[#C6A15B]/30 text-sm font-bold text-[#0A3A32]">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() => setQuantity((v) => v + 1)}
                  className="h-8 w-8 text-lg text-[#0A3A32]
                    hover:bg-[#F5EFE1]"
                >
                  +
                </button>
              </div>
            </div>

            {/* Total */}
            <div className="mt-3 flex items-center justify-between
              border-t border-[#C6A15B]/25 pt-3">
              <span className="text-[13px] font-bold text-[#1B2A26]">
                المجموع النهائي
              </span>

              <span className="text-xl font-extrabold text-[#0A3A32]">
                {product.price * quantity} DH
              </span>
            </div>

            <button
              type="submit"
              className="mt-4 flex w-full items-center justify-center
                gap-2 bg-[#0A3A32] px-4 py-3 text-sm font-bold
                text-[#F5EFE1] transition-all duration-300
                hover:bg-[#12503F] active:scale-[0.98]"
            >
              اطلبي الآن عبر واتساب
              <span className="text-lg">←</span>
            </button>

            <p className="mt-2 text-center text-[11px] text-[#1B2A26]/55">
              ✓ طلبك غادي يوصلنا مباشرة عبر واتساب
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

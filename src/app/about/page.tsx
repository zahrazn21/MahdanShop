"use client";

import Image from "next/image";
import { Gift, ShieldCheck, Target, TrendingDown } from "lucide-react";

const storySteps = [
  {
    step: 4,
    rotate: "-rotate-2",
    year: "امروز",
    title: "خانواده‌ی بزرگ مهدان شاپ و روزهای رویایی‌تر",
    description:
      "همراهی شما، بسته‌های جادویی پر از هدیه و ایده‌های شگفت‌انگیز جدید",
    image: "/images/story/story-today.webp",
  },
  {
    step: 3,
    rotate: "rotate-2",
    year: "سال ۱۴۰۳",
    title: "محصولات موجود در ایران و سفارش‌گیری",
    description: "تحویل فوری از انبار ایران همراه با امکان سفارش مستقیم",
    image: "/images/story/story-iran-stock.webp",
  },
  {
    step: 2,
    rotate: "-rotate-3",
    year: "سال ۱۴۰۲",
    title: "سفارش‌گیری و واردات از چین",
    description: "انتخاب و واردات مستقیم خاص‌ترین و کیوت‌ترین محصولات از چین",
    image: "/images/story/story-china-import.webp",
  },
  {
    step: 1,
    rotate: "rotate-3",
    year: "سال ۱۴۰۱",
    title: "جرقه‌ی یک رویای کیوت",
    description: "عشق به چیزهای کیوت و ایده‌ی داشتن یک فروشگاه رویایی",
    image: "/images/story/story-spark.webp",
  },
];
const promises = [
  {
    image: "/images/promises/promise-safety.webp",
    title: "اصالت و سلامت محصولات",
    description: "تضمین اصالت کالا و بسته‌بندی بهداشتی محصولات",
    className: "bg-pink-50",
  },
  {
    image: "/images/promises/promise-curation.webp",
    title: "گلچین زیباترین‌ها",
    description: "لوازم آرایشی، تحریر، اکسسوری، اسباب‌بازی و کیف",
    className: "bg-violet-50",
  },
  {
    image: "/images/promises/promise-gift.webp",
    title: "بسته‌بندی با عشق و هدیه",
    description: "بسته‌بندی شیک همراه با هدیه‌های کوچک و کیوت",
    className: "bg-amber-50",
  },
];
const reserveSteps = [
  {
    image: "/images/reserve-box/step-pay.webp",
    title: "۱. خرید و رزرو محصول",
    description:
      "مبلغ محصول رو می‌پردازی تا برات کنار گذاشته و رزرو بشه (بدون پرداخت پست!)",
  },
  {
    image: "/images/reserve-box/step-collect.webp",
    title: "۲. جمع‌آوری در صندوقچه",
    description:
      "تا هر زمان که دوست داری (تا ۱۵ روز)، خریدهای جدیدت رو به همین باکس اضافه کن",
  },
  {
    image: "/images/reserve-box/step-ship.webp",
    title: "۳. تسویه یک‌جای ارسال و تحویل",
    description:
      "هر وقت خریدات کامل شد، درخواست ارسال میدی و فقط هزینه‌ی یک جعبه رو می‌پردازی!",
  },
];
const boxSizes = [
  {
    image: "/images/reserve-box/box-small.webp",
    imageSize: "size-14 md:w-24",
    name: "جعبه کوچک (S) - ۳۵ هزار تومان",
    description: "مناسب اکسسوری، لوازم‌تحریر فانتزی و آیتم‌های ریز",
  },
  {
    image: "/images/reserve-box/box-medium.webp",
    imageSize: "size-16 md:w-22",
    name: "جعبه متوسط (M) - ۴۵ هزار تومان",
    description: "مناسب پالت‌ها، لوازم آرایشی و روتین‌های پوستی",
  },
  {
    image: "/images/reserve-box/box-large.webp",
    imageSize: "size-20 md:w-28",
    name: "جعبه بزرگ (L) - ۵۵ هزار تومان",
    description: "مناسب سفارش‌های حجیم، کیف، لگو و ست‌های هدیه",
  },
];
const reserveBenefits = [
  {
    icon: TrendingDown,
    title: "کاهش چشمگیر هزینه ارسال",
    description: "(تا ۷۰٪ صرفه‌جویی)",
  },
  {
    icon: ShieldCheck,
    title: "تضمین موجودی",
    description: "(آیتم‌های محبوبیت‌تو نمیشن)",
  },
  {
    icon: Gift,
    title: "بسته‌بندی یکپارچه",
    description: "همراه با هدیه اختصاصی",
  },
];
export default function AboutPage() {
  return (
    <div className="min-h-screen relative overflow-hidden rounded-4xl border border-[#fdf5f9] shadow shadow-amber-50">
      <section className="container mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-black text-center text-pink-900 mb-6">
          ✨ درباره ما - دنیای مهدان شاپ ✨
        </h2>

        <div className="@container">
          <div className="overflow-hidden rounded-4xl border border-pink-200 bg-pink-50 bg-[url(/images/story/mascot-gift.webp)] bg-size-[220%_auto] bg-top-left bg-no-repeat pt-[50%] lg:flex lg:aspect-1949/450 lg:flex-col lg:justify-center lg:bg-size-[100%_100%] lg:pt-0">
            <div className="px-6 py-6 text-center lg:w-1/2 lg:py-0 lg:pr-[6cqw] lg:pl-0 lg:text-right">
              <h3 className="text-xl font-black leading-[1.6] text-pink-900 lg:text-[2.3cqw]">
                پشتِ هر بسته‌ی کیوت،
                <br />
                یک داستان کوچولو هست... 💕
              </h3>
              <p className="mt-2 text-sm leading-7 text-pink-800 lg:mt-[0.6cqw] lg:text-[1.2cqw] lg:leading-[1.8]">
                داستان تولد مهدان شاپ: چطور یک رویای فانتزی تبدیل به دنیای
                رنگارنگ شما شد 🌈🌸
              </p>
              <p className="mt-1 text-sm leading-7 text-pink-700 lg:text-[1.1cqw] lg:leading-[1.8]">
                از ۱۶ اسفند ۱۴۰۲ با تمرکز بر تأمین و واردات مستقیم کالا از چین
                همراه شما هستیم
              </p>
              <button
                type="button"
                className="mt-4 rounded-full border border-pink-200 bg-white px-5 py-2.5 text-sm font-bold text-pink-900 shadow-md shadow-pink-200 transition hover:shadow-lg lg:mt-[1.2cqw] lg:px-[1.8cqw] lg:py-[0.6cqw] lg:text-[1.05cqw]"
              >
                دیدن پشت صحنه بسته‌بندی 📦✨
              </button>
            </div>
          </div>
        </div>
      </section>
      <section dir="rtl" className="container mx-auto px-4 py-8">
        <h2 className="text-2xl md:text-3xl font-black text-center text-pink-900 mb-10">
          ✨ چطور به اینجا رسیدیم؟ 📦
        </h2>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-15 max-w-7xl mx-auto">
          <div
            aria-hidden
            className="hidden lg:block absolute top-24 inset-x-10 border-t-2 border-dashed border-pink-300 -z-10"
          />

          {[...storySteps]
            .sort((a, b) =>
              String(a.step).localeCompare(String(b.step), "fa", {
                numeric: true,
              }),
            )
            .map((item, index) => (
              <div
                key={item.step}
                style={{ animationDelay: `${-index * 0.6}s` }}
                className={`group relative flex gap-3 sm:flex-col sm:gap-0 rounded-3xl bg-white p-3 sm:p-4 shadow-md transition-transform duration-300 ease-out animate-float hover:rotate-0! hover:scale-105 hover:shadow-xl ${item.rotate}`}
              >
                <div className="relative size-28 shrink-0 self-center overflow-hidden rounded-2xl bg-pink-50 sm:mb-4 sm:size-auto sm:w-full sm:self-auto sm:aspect-4/3">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 112px, (max-width: 1024px) 45vw, 23vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                <span className="absolute -top-2 right-4 flex h-7 w-7 items-center justify-center rounded-full bg-pink-500 text-xs font-black text-white shadow transition-transform duration-300 group-hover:animate-jelly">
                  {item.step}
                </span>

                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="mb-2 inline-block w-fit rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                    {item.year}
                  </span>

                  <h3 className="mb-1.5 text-sm font-black leading-6 text-pink-900">
                    {item.step}. {item.title}
                  </h3>

                  <p className="text-xs leading-6 text-pink-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </section>

      <section dir="rtl" className="mx-auto max-w-6xl px-3 pb-8 pt-14 md:px-4">
        <div className="relative rounded-4xl border-4 border-white bg-linear-to-br from-pink-50 via-rose-50 to-violet-100 px-3 pb-6 pt-10 shadow-lg shadow-pink-200/60 md:px-8">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-8 -top-3 h-3 bg-[radial-gradient(circle_at_12px_12px,white_11px,transparent_12px)] bg-size-[24px_12px]"
          />
          <svg
            aria-hidden
            viewBox="0 0 100 60"
            className="absolute -top-8 left-1/2 w-20 -translate-x-1/2 fill-pink-300 stroke-pink-500 md:w-24"
            strokeWidth="2"
            strokeLinejoin="round"
          >
            <path d="M46 26C34 6 8 4 10 24C11 42 34 40 46 30Z" />
            <path d="M54 26C66 6 92 4 90 24C89 42 66 40 54 30Z" />
            <path d="M46 32L32 56L44 52L50 36ZM54 32L68 56L56 52L50 36Z" />
            <rect x="42" y="20" width="16" height="16" rx="6" />
          </svg>
          {[
            "right-[30%] top-3",
            "left-[30%] top-4",
            "left-4 top-16",
            "right-3 top-1/2",
          ].map((position, i) => (
            <span
              key={position}
              aria-hidden
              className={`pointer-events-none absolute animate-twinkle text-xl text-amber-300 ${position}`}
              style={{ animationDelay: `${-i * 0.4}s` }}
            >
              ★
            </span>
          ))}
          <div className="mx-auto mb-3 flex w-fit items-start  md:absolute md:-top-6 md:-right-5 md:mb-0 md:flex-row-reverse">
            <Image
              src="/images/story/mascot-waving.webp"
              alt="مهدان در حال خوشحالی"
              width={300}
              height={300}
              className="h-auto w-28 animate-float object-contain"
            />
            <p className="rounded-3xl border border-pink-200 bg-white px-3 py-2 text-center text-[11px] font-bold leading-5 text-pink-800 shadow-sm">
              یک بسته، یک هزینه،
              <br />
              کلی خوشحالی! 📦✨
            </p>
          </div>

          <div className="mb-7 text-center md:px-44">
            <h2 className="text-lg font-black leading-8 text-pink-900 md:text-2xl">
              قابلیت ویژه: صندوقچه رزرو و ارسال یکجا (باکس اقتصادی مهدان) ✨
            </h2>
            <p className="mt-2 text-xs leading-6 text-pink-700 md:text-sm">
              چرا برای هر سفارش جداگانه هزینه پست بدی؟ محصولاتت رو رزرو کن و همه
              رو با یک هزینه ارسال تحویل بگیر! 💝
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="flex flex-col rounded-3xl border-2 border-pink-100 bg-white/80 p-4">
              <h3 className="mb-4 text-center text-lg font-black text-pink-900">
                چطور کار می‌کنه؟
              </h3>

              <div>
                {reserveSteps.map((item) => (
                  <div key={item.title} className="group flex gap-4 h-22">
                    <div className="flex flex-col items-center">
                      <div className="relative size-16 shrink-0 rounded-2xl border border-pink-200 bg-pink-100">
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes="48px"
                          className="object-contain p-1.5"
                        />
                      </div>
                      <span className="w-0.5 flex-1 bg-pink-200 group-last:hidden h-5" />
                    </div>
                    <div className="flex-1 pb-4 place-content-center">
                      <p className="text-sm font-black text-pink-900">
                        {item.title}
                      </p>
                      <p className="text-xs leading-6 text-pink-700">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-auto rounded-3xl border border-pink-200 bg-pink-50/70 px-3 pb-3">
                <h3 className="mx-auto -mt-3 mb-3 flex w-fit items-center gap-1.5 rounded-full border-2 border-white bg-pink-200 px-5 py-1 text-sm font-black text-pink-900">
                  <Gift size={16} className="text-pink-600" />
                  مزایای صندوقچه رزرو
                </h3>

                <div className="grid gap-2 sm:grid-cols-3 sm:divide-x sm:divide-x-reverse sm:divide-pink-200">
                  {reserveBenefits.map((benefit) => (
                    <div
                      key={benefit.title}
                      className="flex flex-col items-center gap-1 px-2 text-center"
                    >
                      <benefit.icon size={18} className="text-pink-500" />
                      <p className="text-xs font-bold text-pink-900">
                        {benefit.title}
                      </p>
                      <p className="text-[11px] text-pink-600">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="rounded-3xl border-2 border-pink-100 bg-white/80 p-4">
              <h3 className="mb-4 text-center text-lg font-black text-pink-900">
                سیستم جعبه‌های سه سایز
              </h3>

              <div className="space-y-3">
                {boxSizes.map((box) => (
                  <div
                    key={box.name}
                    className="flex items-center gap-3 rounded-2xl border border-pink-200 bg-pink-50/70 p-3 transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-pink-200"
                  >
                    <div className="flex  shrink-0 items-center justify-center w-20 md:w-28">
                      <div className={`relative ${box.imageSize}`}>
                        <Image
                          src={box.image}
                          alt={box.name}
                          fill
                          sizes="112px"
                          className="object-contain object-bottom"
                        />
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-black text-pink-900">
                        {box.name}
                      </p>
                      <p className="text-xs leading-6 text-pink-700">
                        {box.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-center text-xs text-amber-700">
                💡 <b>هوشمند:</b> سیستم به‌طور خودکار کوچک‌ترین جعبه‌ی مناسب رو
                برات انتخاب می‌کنه!
              </p>
            </div>
          </div>
        </div>
      </section>

      <section dir="rtl" className="container mx-auto px-4 py-8 max-w-7xl">
        <h2 className="text-2xl md:text-3xl font-black text-center text-pink-900 mb-8">
          ✨ قول ما به شما 🤝
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          {promises.map((promise) => (
            <div
              key={promise.title}
              className={`group relative overflow-hidden rounded-3xl p-6 text-center transition-transform duration-300 hover:-translate-y-1 ${promise.className}`}
            >
              <span
                aria-hidden
                className="absolute left-3 top-3 text-amber-400 text-lg animate-twinkle"
              >
                ✦
              </span>
              <span
                aria-hidden
                className="absolute right-4 top-6 text-pink-300 text-xs animate-twinkle [animation-delay:-0.4s]"
              >
                ✦
              </span>
              <span
                aria-hidden
                className="absolute left-6 bottom-4 text-violet-300 text-sm animate-twinkle [animation-delay:-0.8s]"
              >
                ✦
              </span>

              <span
                aria-hidden
                className="absolute right-6 bottom-6 text-white text-base animate-twinkle [animation-delay:-1.1s] [text-shadow:0_0_6px_white,0_0_12px_#fff,0_0_18px_#f472b6]"
              >
                ✦
              </span>
              <span
                aria-hidden
                className="absolute left-1/2 top-2 text-white text-sm animate-twinkle [animation-delay:-0.2s] [text-shadow:0_0_5px_white,0_0_10px_#fff]"
              >
                ✦
              </span>
              <span
                aria-hidden
                className="absolute right-1/3 bottom-10 text-amber-300 text-sm animate-twinkle [animation-delay:-1.4s]"
              >
                ✧
              </span>
              <span
                aria-hidden
                className="absolute left-4 top-1/2 text-white text-xs animate-twinkle [animation-delay:-0.6s] [text-shadow:0_0_5px_white,0_0_10px_#fff]"
              >
                ✧
              </span>
              <span
                aria-hidden
                className="absolute right-2 top-1/3 text-pink-200 text-base animate-twinkle [animation-delay:-1.7s]"
              >
                ✦
              </span>
              <div className="relative mx-auto mb-3 h-20 w-20">
                <Image
                  src={promise.image}
                  alt={promise.title}
                  fill
                  sizes="80px"
                  className="object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <h3 className="relative font-extrabold text-gray-800 mb-2">
                {promise.title}
              </h3>
              <p className="relative text-xs text-gray-500 leading-6">
                {promise.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

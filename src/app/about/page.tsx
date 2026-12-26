"use client";

import Image from "next/image";
import { Target } from "lucide-react";

export interface FeatureBox {
  id: number;
  image: string;
  title: string;
  description: string;
}

export const featureBoxes: FeatureBox[] = [
  {
    id: 1,
    image: "/images/icons/gift.webp",
    title: "محصولات خاص و فانتزی",
    description: "انتخابی از بهترین و خاص‌ترین محصولات برای شما",
  },
  {
    id: 2,
    image: "/images/icons/bag.webp",
    title: "کیفیت بالا",
    description: "ما به کیفیت محصولات خود اهمیت زیادی می‌دهیم",
  },
  {
    id: 3,
    image: "/images/icons/satisfaction.webp",
    title: "رضایت شما",
    description: "رضایت و لبخند شما، اولویت اصلی ماست",
  },
  {
    id: 4,
    image: "/images/icons/car.webp",
    title: "ارسال سریع و مطمئن",
    description: "سفارش‌های شما در سریع‌ترین زمان ممکن ارسال می‌شود",
  },
];
export default function AboutPage() {
  return (
    <div
      style={{
        backgroundImage: "url('/images/.png')",
        backgroundSize: "cover",
        backgroundPosition: "left",
      }}
      className="min-h-screen relative overflow-hidden rounded-4xl border border-[#fdf5f9] shadow shadow-amber-50"
    >
      <section className="relative overflow-hidden ">
        <div className="absolute inset-0 z-0">
          <Image
            width={1800}
            height={600}
            src="/images/bannerAbout.webp"
            alt="درباره ما"
            className="object-cover brightness-50"
            priority
          />
        </div>
        <div className="relative z-10 container mx-auto px-4 py-24 md:py-32 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in">
            داستان ما
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90 animate-fade-in-up">
            از ۱۶ اسفند ۱۴۰۲ با تمرکز بر تأمین و واردات مستقیم کالا از چین همراه
            شما هستیم
          </p>
        </div>
      </section>
      <section className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-12 items-center px-10">
          <div className="lg:w-full">
            <div className="relative overflow-hidden ">
              <Image
                src="/images/about.webp"
                alt="فروشگاه مهدان"
                width={800}
                height={700}
                className="object-cover w-full h-auto"
              />
            </div>
          </div>
          <div className="lg:w-2/3 text-center lg:text-right  justify-items-center grid gap-6 text-xl">
            <div className="flex items-center justify-between gap-5">
              <Image
                src="/images/love2.webp"
                alt="فروشگاه مهدان"
                width={500}
                height={400}
                className="object-cover w-8 h-auto -rotate-8"
              />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                درباره ما
              </h2>
              <Image
                src="/images/love2.webp"
                alt="فروشگاه مهدان"
                width={500}
                height={400}
                className="object-cover w-8 h-auto rotate-8"
              />
            </div>
            <p className="text-pink-600 leading-relaxed mb-4">
              مهدان شاپ دنیایی از زیبایی و شادی
            </p>
            <p dir="rtl" className="text-pink-800 leading-relaxed text-center">
              مهدان شاپ از ۱۶ اسفند ۱۴۰۲ فعالیت خود را با تمرکز بر تأمین و
              واردات مستقیم کالا از چین آغاز کرد.
            </p>
            <p dir="rtl" className="text-pink-800 leading-relaxed text-center">
              ما با تجربه در خرید و تأمین کالا از پلتفرم‌های Taobao و 1688،
              سفارش‌های خرده و عمده را پوشش می‌دهیم و در کنار آن، محصولات منتخب
              را به‌صورت موجودی آماده عرضه می‌کنیم.
            </p>
          </div>
        </div>
      </section>
      <section dir="rtl" className="container mx-auto px-4 py-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {featureBoxes.map((box) => (
            <div
              key={box.id}
              className="bg-[#fdf5f9] rounded-3xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 group flex flex-col h-full"
            >
              <div className="h-32 flex items-center justify-center mb-3">
                <Image
                  src={box.image}
                  alt={box.title}
                  width={400}
                  height={300}
                  className={`object-contain w-auto h-full ${box.title == "ارسال سریع و مطمئن" && "-scale-x-100"} `}
                />
              </div>

              <h3 className="text-base font-bold text-pink-800 mb-2 min-h-12 flex items-center justify-center">
                {box.title}
              </h3>

              <p className="text-xs text-pink-500 leading-relaxed flex-1">
                {box.description}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="container mx-auto px-4 py-16">
        <div className="bg-linear-to-r from-pink-500 to-rose-500 rounded-3xl p-8 md:p-12 text-center text-white shadow-xl">
          <div className="max-w-3xl mx-auto">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold mb-4">هدف ما</h2>
            <p dir="rtl" className="text-lg leading-relaxed mb-6">
              هدف ما ایجاد دسترسی ساده‌تر و مطمئن‌تر به تنوعی از محصولات بازار
              چین است؛ از انتخاب و تأمین کالا تا رسیدن آن به دست مشتری.
            </p>
            <p className="text-white/80">
              زیبایی حق همه است، ما فقط راه را نشان می‌دهیم
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

const messages = [
  { icon: "🚚", text: "ارسال رایگان برای سفارش‌های بالای ۸۰۰ هزار تومان" },
  { icon: "🎀", text: "تخفیف‌های ویژه" },
  { icon: "💎", text: "ضمانت اصالت کالا" },
  { icon: "💬", text: "پشتیبانی ۲۴ ساعته" },
];

export default function TopBar() {
  return (
    <div dir="ltr" className="relative overflow-hidden bg-linear-to-r from-pink-500 via-rose-400 to-pink-500 py-2 text-sm font-bold text-white">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((half) => (
          <div key={half} aria-hidden={half === 1} className="flex shrink-0">
            {[...messages, ...messages].map(({ icon, text }, i) => (
              <div key={i} dir="rtl" className="flex items-center gap-2 whitespace-nowrap px-6">
                <span className="inline-block animate-hop">{icon}</span>
                <span>{text}</span>
                <span className="mr-8 inline-block animate-twinkle text-yellow-200">✦</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 animate-shine bg-linear-to-r from-transparent via-white/50 to-transparent" />
    </div>
  );
}
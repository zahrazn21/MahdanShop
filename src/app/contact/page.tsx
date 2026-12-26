"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Phone,
  Mail,
  Send,
  CheckCircle,
  Camera,
  MessageCircle,
  UserRound,
  Instagram,
} from "lucide-react";
import TelegramIcon from "@/src/components/ui/TelegramIcon";

export interface ContactField {
  name: string;
  label: string;
  type: "text" | "email" | "select" | "textarea";
  placeholder: string;
  required: boolean;
  options?: { value: string; label: string }[];
  rows?: number;
}

export const contactFormFields: ContactField[] = [
  {
    name: "name",
    label: "نام و نام خانوادگی",
    type: "text",
    placeholder: "علی محمدی",
    required: true,
  },
  {
    name: "email",
    label: "ایمیل",
    type: "email",
    placeholder: "example@email.com",
    required: true,
  },
  {
    name: "subject",
    label: "موضوع",
    type: "select",
    placeholder: "انتخاب کنید",
    required: true,
    options: [
      { value: "", label: "انتخاب کنید" },
      { value: "پشتیبانی", label: "پشتیبانی محصولات" },
      { value: "سفارش", label: "پیگیری سفارش" },
      { value: "انتقاد", label: "انتقاد و پیشنهاد" },
      { value: "همکاری", label: "همکاری با ما" },
      { value: "سایر", label: "سایر موارد" },
    ],
  },
  {
    name: "message",
    label: "پیام شما",
    type: "textarea",
    placeholder: "متن پیام خود را بنویسید...",
    required: true,
    rows: 5,
  },
];

const contactInfo = [
  {
    id: 1,
    icon: Phone,
    title: "شماره تماس",
    value: "09367237880",
    subtitle: null,
    valueDir: "ltr" as const,
    link: "tel:+989367237880",
  },
  {
    id: 2,
    icon: Mail,
    title: "ایمیل",
    value: "mahdanshop@gmail.com",
    subtitle: null,
    valueDir: "ltr" as const,
    link: "mailto:mahdanshop@gmail.com",
  },
  {
    id: 3,
    icon: TelegramIcon,
    title: "تلگرام",
    value: "@mahdanshopp",
    subtitle: "ما را در تلگرام دنبال کنید",
    valueDir: "ltr" as const,
    link: "https://t.me/mahdanshopp",
  },
  {
    id: 4,
    icon: MessageCircle,
    title: "بله",
    value: "@mahdanshopp",
    subtitle: "ما را در بله دنبال کنید",
    valueDir: "ltr" as const,
    link: "https://ble.ir/mahdanshopp",
  },
  {
    id: 5,
    icon: UserRound,
    title: "ادمین در تلگرام",
    value: "@MahdanAdmin",
    subtitle: "ارتباط مستقیم با ادمین",
    valueDir: "ltr" as const,
    link: "https://t.me/MahdanAdmin",
  },
  {
    id: 6,
    icon: UserRound,
    title: "ادمین در بله",
    value: "@MahdanAdmin",
    subtitle: "ارتباط مستقیم با ادمین",
    valueDir: "ltr" as const,
    link: "https://ble.ir/MahdanAdmin",
  },
  {
    id: 7,
    icon: Instagram,
    title: "اینستاگرام",
    value: "@mahdanshop",
    subtitle: "ما را دنبال کنید",
    valueDir: "ltr" as const,
    link: "https://instagram.com/mahdanshop",
  },
];

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name as keyof ContactFormData]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const renderField = (field: (typeof contactFormFields)[0]) => {
    const commonClassName =
      "w-full px-4 py-3 bg-[#fdf5f9] outline-2 outline-[#f9d7e5] border border-white rounded-3xl focus:outline-pink-400  focus:ring-2 focus:ring-pink-100 transition-all";
    const fieldName = field.name as keyof ContactFormData;
    const fieldValue = formData[fieldName] || "";

    switch (field.type) {
      case "textarea":
        return (
          <textarea
            key={field.name}
            name={field.name}
            value={fieldValue || ""}
            onChange={handleChange}
            required={field.required}
            placeholder={field.placeholder}
            rows={field.rows || 4}
            className={commonClassName + " resize-none"}
          />
        );

      case "select":
        return (
          <select
            key={field.name}
            name={field.name}
            value={fieldValue || ""}
            onChange={handleChange}
            required={field.required}
            className={commonClassName}
          >
            {field.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      default:
        return (
          <input
            key={field.name}
            type={field.type}
            name={field.name}
            value={fieldValue || ""}
            onChange={handleChange}
            required={field.required}
            placeholder={field.placeholder}
            className={commonClassName}
          />
        );
    }
  };
  return (
    <div className=" min-h-screen  pt-12">
      <div className="container max-w-6xl mx-auto px-4">
        <div className="text-center mb-12 justify-items-center grid gap-6">
          <div className=" flex items-center justify-between gap-5">
            <Image
              src="/images/love2.webp"
              alt="فروشگاه مهدان"
              width={500}
              height={400}
              className="object-cover w-8 h-auto -rotate-8"
            />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              تماس با ما
            </h2>
            <Image
              src="/images/love2.webp"
              alt="فروشگاه مهدان"
              width={500}
              height={400}
              className="object-cover w-8 h-auto rotate-8"
            />
          </div>
          <p className="text-pink-600 max-w-2xl mx-auto">
            خوشحال می‌شیم نظرات، پیشنهادات و سوالات شما رو بشنویم
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div
            dir="rtl"
            className="bg-[#ffc6e2] rounded-4xl border border-white shadow-md p-6 md:p-8 order-1 lg:order-2"
          >
            <div className="flex items-center gap-2 mb-6">
              <Send className="w-6 h-6 text-pink-500" />
              <h2 className="text-2xl font-bold text-gray-800">ارسال پیام</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {contactFormFields.map((field) => (
                <div key={field.name}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {field.label} {field.required && "*"}
                  </label>
                  {renderField(field)}
                </div>
              ))}

              <button
                type="submit"
                className="w-full bg-linear-to-r from-pink-500 to-rose-500 text-white py-3 rounded-xl font-semibold hover:from-pink-600 hover:to-rose-600 transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              >
                <Send className="w-5 h-5" />
                ارسال پیام
              </button>
              {isSubmitted && (
                <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-xl text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span>پیام شما با موفقیت ارسال شد</span>
                </div>
              )}
            </form>
          </div>

          <div className="space-y-6 order-2 lg:order-1">
            <div
              dir="rtl"
              className="relative bg-[#fdf5f9] rounded-4xl border border-white shadow-md p-6 md:p-8"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                راه‌های ارتباطی
              </h2>
              <div className="absolute -top-12 md:-top-10 left-[40%] md:left-[43%] w-15 h-15 md:w-20 md:h-20 bg-pink-100 border-2 border-[#ffeaf2] shadow-md shadow-pink-200 rounded-full flex items-center justify-center flex-shrink-0">
                <Image
                  src="/images/love2.webp"
                  alt="فروشگاه مهدان"
                  width={500}
                  height={400}
                  className="object-cover w-10 h-auto "
                />
              </div>

              <div className="space-y-5">
                {contactInfo.map((item, index) => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-4 pb-4 ${index !== contactInfo.length - 1 ? "border-b-2 border-pink-100" : ""}`}
                  >
                    <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center shrink-0">
                      <item.icon className="w-6 h-6 text-pink-500 drop-shadow-[0_2px_1px_#ff9ecef0]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{item.title}</p>
                      {item.link ? (
                        <a
                          dir={item.valueDir}
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`text-lg font-semibold text-pink-800 hover:text-pink-600 transition-colors ${item.valueDir === "ltr" ? "dir-ltr" : ""}`}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p
                          className={`text-lg font-semibold text-pink-800 ${item.valueDir === "ltr" ? "dir-ltr" : ""}`}
                        >
                          {item.value}
                        </p>
                      )}
                      {item.subtitle && (
                        <p className="text-xs text-[#cb1f97]">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className=" grid justify-items-center mt-5">
        <Image
          src="/images/post.webp"
          alt="فروشگاه مهدان"
          width={500}
          height={400}
          className="object-cover w-2/3 h-auto content-center"
        />
      </div>
    </div>
  );
}

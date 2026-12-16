import { Link } from "react-router-dom";
import { ShieldCheck, Car, HeartPulse, ArrowRight } from "lucide-react";

const categories = [
  {
    title: "ประกันภัยรถยนต์",
    description: "เลือกแผนประกันภัยรถยนต์ที่เหมาะกับคุณ",
    icon: Car,
  },
  {
    title: "ประกันสุขภาพ",
    description: "ดูแลสุขภาพและลดความเสี่ยงค่าใช้จ่าย",
    icon: HeartPulse,
  },
];

function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-blue-600">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white">
              <ShieldCheck size={18} />
              Insurance Made Simple
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
              ประกันภัยที่ใช่
              <br />
              เพื่อความอุ่นใจของคุณ
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-blue-100">
              ค้นหาและเลือกแผนประกันภัยที่เหมาะสม พร้อมสั่งซื้อได้ง่าย ๆ
              ในแพลตฟอร์มเดียว
            </p>

            <Link
              to="/insurance"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-blue-600 transition-colors hover:bg-blue-50"
            >
              เลือกแผนประกันภัย
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">ประเภทประกันภัย</h2>

          <p className="mt-2 text-gray-500">เลือกประเภทประกันภัยที่คุณสนใจ</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.title}
                to="/insurance"
                className="group rounded-xl border border-gray-200 bg-white p-6 transition-all hover:border-blue-300 hover:shadow-md"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon size={26} />
                </div>

                <h3 className="text-lg font-semibold text-gray-900">
                  {category.title}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {category.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-medium text-blue-600">
                  ดูแผนประกันภัย
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default HomePage;

import { Link, NavLink } from "react-router-dom";
import { ShieldCheck, ShoppingCart, Menu } from "lucide-react";

const navItems = [
  { label: "หน้าหลัก", path: "/" },
  { label: "ประกันภัย", path: "/insurance" },
  { label: "คำสั่งซื้อ", path: "/orders" },
];

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <ShieldCheck className="h-8 w-8 text-blue-600" />

          <span className="text-xl font-bold text-gray-900">
            ANC <span className="text-blue-600">Insurtech</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link
            to="/orders"
            className="hidden items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 sm:flex"
          >
            <ShoppingCart size={18} />
            คำสั่งซื้อของฉัน
          </Link>

          <button
            type="button"
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
            aria-label="เปิดเมนู"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;

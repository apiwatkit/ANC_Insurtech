import { ShieldCheck } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-blue-600" />

            <span className="font-bold text-gray-900">ANC Insurtech</span>
          </div>

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} ANC Insurtech. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

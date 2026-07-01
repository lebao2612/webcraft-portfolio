import Link from "next/link";
import { Facebook, Mail, Phone, MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-gray-100 bg-gray-50">
      <div className="container grid gap-10 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-bold text-lg">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white">
              W
            </span>
            {site.brand}
          </div>
          <p className="mt-4 max-w-xs text-sm text-gray-600">{site.tagline}</p>
        </div>

        <div>
          <h4 className="font-semibold">Liên kết</h4>
          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li><Link href="/" className="hover:text-brand-600">Trang chủ</Link></li>
            <li><Link href="/projects" className="hover:text-brand-600">Dự án</Link></li>
            <li><Link href="/#services" className="hover:text-brand-600">Dịch vụ</Link></li>
          </ul>
        </div>

        <div id="contact-info">
          <h4 className="font-semibold">Liên hệ</h4>
          <ul className="mt-4 space-y-3 text-sm text-gray-600">
            <li>
              <a href={site.contact.messenger} target="_blank" className="flex items-center gap-2 hover:text-brand-600">
                <MessageCircle size={16} /> Nhắn Messenger
              </a>
            </li>
            <li>
              <a href={site.contact.zalo} target="_blank" className="flex items-center gap-2 hover:text-brand-600">
                <MessageCircle size={16} /> Chat Zalo
              </a>
            </li>
            <li>
              <a href={`tel:${site.contact.phone}`} className="flex items-center gap-2 hover:text-brand-600">
                <Phone size={16} /> {site.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className="flex items-center gap-2 hover:text-brand-600">
                <Mail size={16} /> {site.contact.email}
              </a>
            </li>
            <li>
              <a href={site.contact.facebookPage} target="_blank" className="flex items-center gap-2 hover:text-brand-600">
                <Facebook size={16} /> Facebook Page
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-100 py-5">
        <p className="container text-center text-xs text-gray-500">
          © {new Date().getFullYear()} {site.brand}. Thiết kế & phát triển web app.
        </p>
      </div>
    </footer>
  );
}

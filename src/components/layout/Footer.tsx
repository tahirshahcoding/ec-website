import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";

const serviceLinks = [
  { label: "Artificial Intelligence", href: "/services" },
  { label: "Software Development", href: "/services" },
  { label: "Web Development", href: "/services" },
  { label: "Mobile Applications", href: "/services" },
  { label: "Branding & Design", href: "/services" },
  { label: "Digital Marketing", href: "/services" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Eagle AI", href: "/eagleai" },
  { label: "Contact", href: "/contact" },
];

function ColumnLink({ label, href }: { label: string; href: string }) {
  return (
    <li>
      <Link
        href={href}
        className="group inline-flex items-center gap-1 text-xs text-[#475569] transition-colors hover:text-[#0F172A]"
      >
        {label}
        <ArrowUpRight
          className="h-3 w-3 -translate-x-0.5 translate-y-0.5 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
          strokeWidth={2}
        />
      </Link>
    </li>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E3E8F5] bg-[#FCFCFD]">
      <div className="mx-auto w-full px-5 py-12 sm:px-6 lg:px-16 xl:px-24">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <Image
                src="/logo.webp"
                alt="EagleNest Creations"
                width={26}
                height={26}
                className="h-6 w-6 object-contain"
              />
              <span className="text-[15px] font-bold tracking-tight text-[#0F172A]">
                <span className="bg-[linear-gradient(135deg,#5B5FFF,#8B5CF6)] bg-clip-text text-transparent">Eagle</span>
                <span>Nest</span>
                <span className="font-normal text-[#475569]"> Creations</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#475569]">
              A premium digital studio building AI, software, and brand experiences.
            </p>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h4 className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0F172A]">
              Services
            </h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <ColumnLink key={link.label} {...link} />
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h4 className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0F172A]">
              Company
            </h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <ColumnLink key={link.label} {...link} />
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-3">
            <h4 className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0F172A]">
              Contact
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:team.eaglenestcreations@gmail.com"
                  className="inline-flex items-center gap-2 text-xs text-[#475569] transition-colors hover:text-[#0F172A]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#8B5CF6]" strokeWidth={1.8} />
                  team.eaglenestcreations@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+923464451505"
                  className="inline-flex items-center gap-2 text-xs text-[#475569] transition-colors hover:text-[#0F172A]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#5B5FFF]" strokeWidth={1.8} />
                  +92 346 4451505
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/923464451505"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-[#475569] transition-colors hover:text-[#0F172A]"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#10B981]" strokeWidth={1.8} />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-1 rounded-full border border-[#5B5FFF]/30 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#5B5FFF] transition-colors hover:bg-[#5B5FFF]/[0.06] hover:border-[#5B5FFF]/60"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-3 w-3" strokeWidth={2.5} />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#E3E8F5] pt-5 sm:flex-row">
          <p className="text-[11px] text-[#475569]">
            © {year} EagleNest Creations. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-[11px] text-[#475569]">
            <Link href="/privacy" className="transition-colors hover:text-[#0F172A]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#0F172A]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

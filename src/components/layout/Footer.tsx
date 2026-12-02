import Link from "next/link";
import Image from "next/image";
import { Camera, Mail, Phone } from "lucide-react";
import { siteContact, siteName } from "@/lib/site";

const footerLinks = {
  institute: {
    title: "School",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Blog", href: "/blogs" },
    ],
  },
  courses: {
    title: "Courses",
    links: [
      { label: "CA Foundation", href: "/courses/foundation" },
      { label: "CA Intermediate", href: "/courses/intermediate" },
      { label: "CA Final", href: "/courses/final" },
      { label: "All Courses", href: "/courses" },
    ],
  },
  resources: {
    title: "Resources",
    links: [
      { label: "Free Notes", href: "/resources?type=Notes" },
      { label: "Video Lectures", href: "/resources?type=Video" },
      { label: "Mock Tests & Papers", href: "/resources" },
      { label: "All Resources", href: "/resources" },
    ],
  },
};

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* Main Footer */}
      <div className="container-wide py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-6 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <Link href="/" className="mb-5 inline-flex rounded bg-white">
              <Image
                src="/logo/dacalogo.png"
                alt="Delhi CA School"
                width={140}
                height={40}
                className="h-10 w-[140px] rounded object-cover"
              />
            </Link>

            <p className="text-white/80 text-sm leading-relaxed mb-8 max-w-xs">
              {siteName} supports CA aspirants with course information,
              study resources, and preparation guidance from Foundation to Final.
            </p>

            <div className="space-y-3">
              <a
                href={siteContact.phoneHref}
                className="flex items-center gap-3 text-white/90 hover:text-gold transition-colors text-sm"
              >
                <Phone size={15} className="text-gold" />
                {siteContact.phone}
              </a>
              <a
                href={`mailto:${siteContact.email}`}
                className="flex items-center gap-3 text-white/90 hover:text-gold transition-colors text-sm"
              >
                <Mail size={15} className="text-gold" />
                {siteContact.email}
              </a>
              <a
                href={siteContact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/90 hover:text-gold transition-colors text-sm"
              >
                <Camera size={15} className="text-gold" />
                @{siteContact.instagram}
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-semibold text-sm mb-5 tracking-wide uppercase">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={`${link.href}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-white/80 hover:text-gold text-sm transition-colors leading-relaxed"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Address Column */}
          <div className="min-w-0">
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wide text-white">
              Visit Us
            </h4>
            <address className="mb-4 text-sm not-italic leading-relaxed text-white/80">
              2nd Floor, Savitri Cinema Complex, Co-Working Space Design, Block
              E, Greater Kailash II, Greater Kailash, New Delhi, Delhi 110048
            </address>
            <iframe
              allowFullScreen
              className="h-48 w-full rounded-lg border-0"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56098.63265478796!2d77.16114699182975!3d28.504696867398685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3115a04b78f%3A0x59a878b36689c0ae!2sDelhi%20Law%20School!5e0!3m2!1sen!2sin!4v1794562618094!5m2!1sen!2sin"
              title="Map showing Delhi Law School, Greater Kailash II, New Delhi"
            />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-wide py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm text-center sm:text-left">
              © {new Date().getFullYear()} {siteName}. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-white/60 hover:text-gold text-sm transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-white/60 hover:text-gold text-sm transition-colors"
              >
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

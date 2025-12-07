"use client";
import Link from "next/link";

interface LinkItem {
  label: string;
  href: string;
}

interface NavbarProps {
  backgroundColor?: string;
  links?: LinkItem[];
  logo?: string;
}

export default function Navbar({ backgroundColor = "black", links = [], logo = "MySite" }: NavbarProps) {
  return (
    <nav
      style={{ backgroundColor }}
      className="w-full text-white py-4 px-6 flex items-center justify-between"
    >
      <h1 className="text-xl font-bold">{logo}</h1>

      <div className="flex gap-6">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="hover:underline">
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
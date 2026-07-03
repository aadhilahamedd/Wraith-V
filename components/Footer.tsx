"use client";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-surface)] py-8 mt-auto text-[var(--color-on-surface)]">
      <div className="pl-16 md:pl-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">© {new Date().getFullYear()} WRAITH. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="https://facebook.com" target="_blank" aria-label="Facebook">
              <FaFacebookF size={20} className="hover:text-[var(--color-primary)] transition-colors" />
            </Link>
            <Link href="https://instagram.com" target="_blank" aria-label="Instagram">
              <FaInstagram size={20} className="hover:text-[var(--color-primary)] transition-colors" />
            </Link>
            <Link href="https://twitter.com" target="_blank" aria-label="Twitter">
              <FaTwitter size={20} className="hover:text-[var(--color-primary)] transition-colors" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

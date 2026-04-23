import Link from "next/link";
import { mainNavigation } from "@/lib/navigation";

export function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold mb-6">OPPOLIA</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Leading the high-end custom home market in Kenya. Premium woodworks and whole-home solutions.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-6">Products</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="/products/kitchen" className="hover:text-white transition-colors">Kitchen Cabinets</Link></li>
              <li><Link href="/products/bedroom" className="hover:text-white transition-colors">Wardrobes</Link></li>
              <li><Link href="/products/bathroom" className="hover:text-white transition-colors">Bathroom Vanities</Link></li>
              <li><Link href="/products/doors-and-windows" className="hover:text-white transition-colors">Doors & Windows</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="/showcase" className="hover:text-white transition-colors">Showcase</Link></li>
              <li><Link href="/dealership" className="hover:text-white transition-colors">Dealership</Link></li>
              <li><Link href="/free-catalog" className="hover:text-white transition-colors">Free Catalog</Link></li>
              <li><Link href="/company/about-oppolia" className="hover:text-white transition-colors">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>Mombasa Road, Nairobi, Kenya</li>
              <li>+254 XXX XXX XXX</li>
              <li>info@oppoliakenya.com</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} OPPOLIA Woodworths Kenya. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

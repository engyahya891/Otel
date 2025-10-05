import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center">
          <span className="text-2xl font-bold text-blue-600">Lüks Otel</span>
        </Link>

        <nav className="hidden md:flex space-x-6">
          <Link href="/" className="font-medium text-gray-700 hover:text-blue-600">
            Ana Sayfa
          </Link>
          <Link href="/odalar" className="font-medium text-gray-700 hover:text-blue-600">
            Odalar
          </Link>
          <Link href="/hizmetler" className="font-medium text-gray-700 hover:text-blue-600">
            Hizmetler
          </Link>
          <Link href="/hakkimizda" className="font-medium text-gray-700 hover:text-blue-600">
            Hakkımızda
          </Link>
          <Link href="/iletisim" className="font-medium text-gray-700 hover:text-blue-600">
            İletişim
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <Button asChild variant="outline">
            <Link href="/rezervasyon">Rezervasyon Yap</Link>
          </Button>
          <Button asChild className="hidden md:inline-flex">
            <Link href="/giris">Giriş Yap</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

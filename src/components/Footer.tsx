import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Lüks Otel</h3>
            <p className="mt-4 text-sm text-gray-600">
              Konforlu odalar, muhteşem manzara ve üstün hizmet kalitesiyle unutulmaz bir konaklama deneyimi sunuyoruz.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">Bağlantılar</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/" className="text-sm text-gray-600 hover:text-blue-600">
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link href="/odalar" className="text-sm text-gray-600 hover:text-blue-600">
                  Odalar
                </Link>
              </li>
              <li>
                <Link href="/hizmetler" className="text-sm text-gray-600 hover:text-blue-600">
                  Hizmetler
                </Link>
              </li>
              <li>
                <Link href="/hakkimizda" className="text-sm text-gray-600 hover:text-blue-600">
                  Hakkımızda
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">İletişim</h3>
            <ul className="mt-4 space-y-2">
              <li className="text-sm text-gray-600">
                Sahil Caddesi No:123
              </li>
              <li className="text-sm text-gray-600">
                İstanbul, Türkiye
              </li>
              <li className="text-sm text-gray-600">
                +90 212 123 4567
              </li>
              <li className="text-sm text-gray-600">
                info@luksotel.com
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">Rezervasyon</h3>
            <p className="mt-4 text-sm text-gray-600">
              Hemen rezervasyon yapın ve özel fırsatlardan yararlanın.
            </p>
            <Link
              href="/rezervasyon"
              className="mt-4 inline-block rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Rezervasyon Yap
            </Link>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
          <div className="text-sm text-gray-600">
            &copy; {new Date().getFullYear()} Lüks Otel. Tüm hakları saklıdır.
          </div>
          <div className="flex space-x-6">
            <Link href="/gizlilik-politikasi" className="text-sm text-gray-600 hover:text-blue-600">
              Gizlilik Politikası
            </Link>
            <Link href="/kullanim-kosullari" className="text-sm text-gray-600 hover:text-blue-600">
              Kullanım Koşulları
            </Link>
            <Link href="/cerez-politikasi" className="text-sm text-gray-600 hover:text-blue-600">
              Çerez Politikası
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

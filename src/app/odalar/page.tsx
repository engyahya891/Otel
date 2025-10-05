import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

export const metadata = {
  title: "Odalarımız | Lüks Otel",
  description: "Lüks Otel'in konforlu ve modern odalarını keşfedin. Her ihtiyaca ve bütçeye uygun seçenekler.",
};

export default function RoomsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative">
          <div className="absolute inset-0 bg-blue-900/60" />
          <div
            className="h-[400px] bg-[url('https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80')] bg-cover bg-center"
          >
            <div className="container relative mx-auto flex h-full flex-col items-center justify-center px-4 text-center">
              <h1 className="mb-6 text-4xl font-bold text-white md:text-5xl">
                Odalarımız
              </h1>
              <p className="mb-8 max-w-2xl text-lg text-white">
                Her biri özenle tasarlanmış, konforlu ve modern odalarımızda mükemmel bir konaklama deneyimi yaşayın.
              </p>
            </div>
          </div>
        </section>

        {/* Rooms Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mb-16">
              <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">Tüm Odalarımız</h2>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {allRooms.map((room) => (
                  <Card key={room.id} className="overflow-hidden">
                    <div className="h-64 overflow-hidden">
                      <img
                        src={room.image}
                        alt={room.name}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                    </div>
                    <CardContent className="p-6">
                      <div className="mb-4 flex items-center justify-between">
                        <h3 className="text-xl font-bold">{room.name}</h3>
                        <span className="text-lg font-medium text-blue-600">{room.price} ₺ / gece</span>
                      </div>
                      <p className="mb-4 text-gray-600">{room.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {room.features.map((feature) => (
                          <span key={feature} className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-800">
                            {feature}
                          </span>
                        ))}
                      </div>
                      <div className="mt-6 flex gap-4">
                        <Button asChild variant="outline" className="flex-1">
                          <Link href={`/odalar/${room.id}`}>Detaylar</Link>
                        </Button>
                        <Button asChild className="flex-1">
                          <Link href={`/rezervasyon?oda=${room.id}`}>Rezervasyon</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900">Özel İhtiyaçlarınız mı Var?</h2>
            <p className="mb-8 mx-auto max-w-2xl text-lg text-gray-600">
              Grup rezervasyonları, özel etkinlikler veya ek hizmetler için bizimle iletişime geçin. Size özel çözümler sunmaktan memnuniyet duyarız.
            </p>
            <Button asChild size="lg">
              <Link href="/iletisim">Bizimle İletişime Geçin</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

const allRooms = [
  {
    id: 1,
    name: "Standart Oda",
    price: 750,
    description: "Konforlu ve şık dekore edilmiş standart odalarımız, rahat bir konaklama için gereken her şeye sahiptir.",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    features: ["Klima", "WiFi", "TV", "Mini bar"]
  },
  {
    id: 2,
    name: "Deluxe Oda",
    price: 1250,
    description: "Geniş ve lüks deluxe odalarımız, konfor ve zarafeti bir arada sunuyor.",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
    features: ["Klima", "WiFi", "Deniz Manzarası", "Jakuzi", "Mini bar"]
  },
  {
    id: 3,
    name: "Suit Oda",
    price: 2500,
    description: "En üst düzeyde konfor ve lüksü sunduğumuz suit odalarımızda özel bir konaklama deneyimi yaşayın.",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    features: ["Klima", "WiFi", "Deniz Manzarası", "Jakuzi", "Mini bar", "Oturma Alanı", "Özel Balkon"]
  },
  {
    id: 4,
    name: "Aile Odası",
    price: 1800,
    description: "Aileler için ideal, geniş ve konforlu odalarımızda ailenizle birlikte keyifli bir konaklama.",
    image: "https://images.unsplash.com/photo-1576354302919-96748cb8299e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    features: ["Klima", "WiFi", "TV", "Mini bar", "Çift Yatak", "Ekstra Yatak"]
  },
  {
    id: 5,
    name: "Ekonomik Oda",
    price: 550,
    description: "Ekonomik fiyatlarla konfordan ödün vermeden konaklayabileceğiniz odalarımız.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    features: ["Klima", "WiFi", "TV"]
  },
  {
    id: 6,
    name: "Deniz Manzaralı Oda",
    price: 1500,
    description: "Muhteşem deniz manzarasına sahip, geniş ve konforlu odalarımızda unutulmaz anlar yaşayın.",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    features: ["Klima", "WiFi", "TV", "Mini bar", "Deniz Manzarası", "Balkon"]
  }
];

import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative">
          <div className="absolute inset-0 bg-blue-900/70" />
          <div
            className="h-[600px] bg-[url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80')] bg-cover bg-center"
          >
            <div className="container relative mx-auto flex h-full flex-col items-center justify-center px-4 text-center">
              <h1 className="mb-6 text-4xl font-bold text-white md:text-6xl">
                Lüks Otel'de Konforun Keyfini Çıkarın
              </h1>
              <p className="mb-8 max-w-2xl text-lg text-white">
                Şehrin kalbinde, deniz manzaralı odalarımızda unutulmaz bir konaklama deneyimi yaşayın. En iyi hizmet ve konfor garantisiyle.
              </p>
              <div className="flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0">
                <Button asChild size="lg">
                  <Link href="/rezervasyon">Rezervasyon Yap</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="bg-white/20 text-white hover:bg-white/30">
                  <Link href="/odalar">Odalarımızı Keşfedin</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Rooms */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">Öne Çıkan Odalarımız</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredRooms.map((room) => (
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
                    <Button asChild className="mt-6 w-full">
                      <Link href={`/odalar/${room.id}`}>Detayları Görüntüle</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Button asChild variant="outline">
                <Link href="/odalar">Tüm Odaları Görüntüle</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">Hizmetlerimiz</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <div key={service.id} className="flex flex-col items-center text-center">
                  <div className="mb-4 rounded-full bg-blue-100 p-4">
                    <div className="h-12 w-12 text-blue-600">
                      {/* İkon burada olabilir */}
                    </div>
                  </div>
                  <h3 className="mb-2 text-xl font-bold">{service.name}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-blue-600 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">Özel Teklifimizden Yararlanın</h2>
            <p className="mb-8 text-lg text-white/90">
              3 gece ve üzeri konaklamalarda %15 indirim fırsatını kaçırmayın!
            </p>
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              <Link href="/rezervasyon">Hemen Rezervasyon Yapın</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

const featuredRooms = [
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
  }
];

const services = [
  {
    id: 1,
    name: "7/24 Resepsiyon",
    description: "Profesyonel ekibimiz tüm ihtiyaçlarınız için her zaman hizmetinizdedir."
  },
  {
    id: 2,
    name: "Restoran ve Bar",
    description: "Yerel ve uluslararası lezzetleri tadabileceğiniz restoran ve barımız bulunmaktadır."
  },
  {
    id: 3,
    name: "Spa ve Wellness",
    description: "Kendinizi şımartabileceğiniz spa ve wellness merkezimizde rahatlayın."
  },
  {
    id: 4,
    name: "Ücretsiz Otopark",
    description: "Misafirlerimiz için otel bünyesinde ücretsiz otopark hizmeti sunuyoruz."
  }
];

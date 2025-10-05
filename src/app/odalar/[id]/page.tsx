import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { notFound } from "next/navigation";

type Props = {
  params: { id: string };
};

export function generateStaticParams() {
  return allRooms.map((room) => ({
    id: room.id.toString(),
  }));
}

export function generateMetadata({ params }: Props) {
  const roomId = Number.parseInt(params.id);
  const room = allRooms.find((r) => r.id === roomId);

  if (!room) {
    return {
      title: "Oda Bulunamadı | Lüks Otel",
      description: "Aradığınız oda bulunamadı.",
    };
  }

  return {
    title: `${room.name} | Lüks Otel`,
    description: room.description,
  };
}

export default function RoomDetailPage({ params }: Props) {
  const roomId = Number.parseInt(params.id);
  const room = allRooms.find((r) => r.id === roomId);

  if (!room) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Room Details */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <Link href="/odalar" className="text-blue-600 hover:underline">
                ← Tüm Odalar
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-4">
                  {room.additionalImages?.map((image, index) => (
                    <div key={`room-image-${room.id}-${index}`} className="overflow-hidden rounded-lg">
                      <img
                        src={image}
                        alt={`${room.name} - görsel ${index + 1}`}
                        className="h-24 w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h1 className="text-3xl font-bold">{room.name}</h1>
                <p className="mt-2 text-2xl font-medium text-blue-600">{room.price} ₺ / gece</p>

                <div className="mt-6">
                  <h2 className="text-xl font-semibold">Oda Bilgileri</h2>
                  <p className="mt-2 text-gray-600">{room.description}</p>

                  <div className="mt-4">
                    <h3 className="font-medium">Özellikler:</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {room.features.map((feature) => (
                        <span key={feature} className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-medium">Oda Kapasitesi:</h3>
                    <p className="mt-1 text-gray-600">{room.capacity}</p>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-medium">Oda Boyutu:</h3>
                    <p className="mt-1 text-gray-600">{room.size} m²</p>
                  </div>

                  <div className="mt-8">
                    <Button asChild size="lg" className="w-full">
                      <Link href={`/rezervasyon?oda=${room.id}`}>
                        Rezervasyon Yap
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <Separator className="my-12" />

            {/* Room Policies */}
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-6 text-2xl font-bold">Oda Kuralları ve Politikaları</h2>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="mb-4 text-lg font-semibold">Giriş ve Çıkış</h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>Giriş saati: 14:00</li>
                      <li>Çıkış saati: 12:00</li>
                      <li>Erken giriş ve geç çıkış talepleri müsaitlik durumuna göre değerlendirilir.</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="mb-4 text-lg font-semibold">İptal Politikası</h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>Konaklamadan 48 saat öncesine kadar yapılan iptallerde ücret iadesi yapılır.</li>
                      <li>48 saatten daha kısa sürede yapılan iptallerde ilk gece konaklama bedeli tahsil edilir.</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>

            <Separator className="my-12" />

            {/* Similar Rooms */}
            <div>
              <h2 className="mb-8 text-2xl font-bold">Benzer Odalar</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {similarRooms
                  .filter(r => r.id !== room.id)
                  .slice(0, 3)
                  .map((similarRoom) => (
                    <Card key={similarRoom.id} className="overflow-hidden">
                      <div className="h-48 overflow-hidden">
                        <img
                          src={similarRoom.image}
                          alt={similarRoom.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <CardContent className="p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <h3 className="font-bold">{similarRoom.name}</h3>
                          <span className="font-medium text-blue-600">{similarRoom.price} ₺</span>
                        </div>
                        <Button asChild variant="outline" className="mt-2 w-full" size="sm">
                          <Link href={`/odalar/${similarRoom.id}`}>Görüntüle</Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

// Tüm odalar verisi
const allRooms = [
  {
    id: 1,
    name: "Standart Oda",
    price: 750,
    description: "Konforlu ve şık dekore edilmiş standart odalarımız, rahat bir konaklama için gereken her şeye sahiptir. Modern mobilyalar ve yumuşak renklerle dekore edilmiş odalarımızda kendinizi evinizde hissedeceksiniz.",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=958&q=80",
      "https://images.unsplash.com/photo-1631049035182-249067d7618e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      "https://images.unsplash.com/photo-1587985064135-0366536eab42?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    ],
    features: ["Klima", "WiFi", "TV", "Mini bar", "Kasa", "Duş"],
    capacity: "2 Yetişkin",
    size: 25
  },
  {
    id: 2,
    name: "Deluxe Oda",
    price: 1250,
    description: "Geniş ve lüks deluxe odalarımız, konfor ve zarafeti bir arada sunuyor. Şehir manzaralı, geniş pencereli ve modern tasarımlı deluxe odalarımızda konforlu bir konaklama deneyimi yaşayacaksınız.",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
    ],
    features: ["Klima", "WiFi", "Deniz Manzarası", "Jakuzi", "Mini bar", "Kasa", "Duş", "Saç Kurutma Makinesi"],
    capacity: "2 Yetişkin, 1 Çocuk",
    size: 35
  },
  {
    id: 3,
    name: "Suit Oda",
    price: 2500,
    description: "En üst düzeyde konfor ve lüksü sunduğumuz suit odalarımızda özel bir konaklama deneyimi yaşayın. Ayrı oturma alanı ve yatak odası bulunan suit odalarımız, en üst düzey konfor ve lüksü sunuyor.",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      "https://images.unsplash.com/photo-1570083208573-43db17ade950?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    ],
    features: ["Klima", "WiFi", "Deniz Manzarası", "Jakuzi", "Mini bar", "Oturma Alanı", "Özel Balkon", "Kasa", "Duş", "Saç Kurutma Makinesi"],
    capacity: "2 Yetişkin, 2 Çocuk",
    size: 60
  },
  {
    id: 4,
    name: "Aile Odası",
    price: 1800,
    description: "Aileler için ideal, geniş ve konforlu odalarımızda ailenizle birlikte keyifli bir konaklama sunuyoruz. Çift kişilik ve tek kişilik yataklar bulunan odalarımız, aileler için idealdir.",
    image: "https://images.unsplash.com/photo-1576354302919-96748cb8299e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80",
      "https://images.unsplash.com/photo-1505692952047-1a78307da8f2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    ],
    features: ["Klima", "WiFi", "TV", "Mini bar", "Çift Yatak", "Ekstra Yatak", "Kasa", "Duş"],
    capacity: "2 Yetişkin, 2 Çocuk",
    size: 40
  },
  {
    id: 5,
    name: "Ekonomik Oda",
    price: 550,
    description: "Ekonomik fiyatlarla konfordan ödün vermeden konaklayabileceğiniz odalarımız, bütçe dostu bir konaklama için idealdir. Minimal ama şık tasarımları ile konforunuzu sağlıyoruz.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      "https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=627&q=80",
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
    ],
    features: ["Klima", "WiFi", "TV", "Duş"],
    capacity: "1-2 Yetişkin",
    size: 20
  },
  {
    id: 6,
    name: "Deniz Manzaralı Oda",
    price: 1500,
    description: "Muhteşem deniz manzarasına sahip, geniş ve konforlu odalarımızda unutulmaz anlar yaşayın. Deniz manzaralı balkonunuzda kahvenizi yudumlarken, eşsiz manzaranın tadını çıkarın.",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1590073844006-33659c7c2ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80"
    ],
    features: ["Klima", "WiFi", "TV", "Mini bar", "Deniz Manzarası", "Balkon", "Kasa", "Duş", "Saç Kurutma Makinesi"],
    capacity: "2 Yetişkin",
    size: 30
  }
];

// Benzer odalar (örnek olarak tüm odaları kullanıyoruz, gerçek uygulamada benzerlik algoritması kullanılabilir)
const similarRooms = allRooms;

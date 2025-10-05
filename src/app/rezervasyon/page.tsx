'use client';

import { useState, useEffect, Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import ReservationForm from "@/components/ReservationForm";
import { useSearchParams } from "next/navigation";
import Head from "next/head";

function ReservationFormWithParams() {
  const searchParams = useSearchParams();
  const [selectedRoomId, setSelectedRoomId] = useState<number | undefined>(undefined);

  useEffect(() => {
    const odaParam = searchParams.get('oda');
    if (odaParam) {
      setSelectedRoomId(Number.parseInt(odaParam));
    }
  }, [searchParams]);

  return <ReservationForm selectedRoomId={selectedRoomId} />;
}

export default function ReservationPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Head>
        <title>Rezervasyon | Lüks Otel</title>
        <meta name="description" content="Lüks Otel'de konaklamak için hemen rezervasyon yapın. Kolay ve hızlı rezervasyon sistemi." />
      </Head>

      <Header />

      <main className="flex-1">
        <section className="relative">
          <div className="absolute inset-0 bg-blue-900/60" />
          <div
            className="h-[300px] bg-[url('https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80')] bg-cover bg-center"
          >
            <div className="container relative mx-auto flex h-full flex-col items-center justify-center px-4 text-center">
              <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl">
                Rezervasyon
              </h1>
              <p className="mb-4 max-w-2xl text-lg text-white">
                Aşağıdaki formu doldurarak hızlıca rezervasyon yapabilirsiniz.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <Suspense fallback={<div>Yükleniyor...</div>}>
                <ReservationFormWithParams />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

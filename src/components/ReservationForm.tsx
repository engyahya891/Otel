"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface ReservationFormProps {
  selectedRoomId?: number;
}

const rooms = [
  { id: 1, name: "Standart Oda", price: 750 },
  { id: 2, name: "Deluxe Oda", price: 1250 },
  { id: 3, name: "Suit Oda", price: 2500 },
  { id: 4, name: "Aile Odası", price: 1800 },
  { id: 5, name: "Ekonomik Oda", price: 550 },
  { id: 6, name: "Deniz Manzaralı Oda", price: 1500 },
];

export default function ReservationForm({ selectedRoomId }: ReservationFormProps) {
  const [date, setDate] = useState<{ from: Date; to: Date | undefined }>({
    from: new Date(),
    to: undefined,
  });

  const [roomId, setRoomId] = useState<number | undefined>(selectedRoomId);
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);

  const selectedRoom = roomId ? rooms.find((room) => room.id === roomId) : undefined;
  const nightCount = date.to && date.from
    ? Math.ceil((date.to.getTime() - date.from.getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  const totalPrice = selectedRoom && nightCount ? selectedRoom.price * nightCount : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (date.from && date.to && roomId) {
      setIsConfirmDialogOpen(true);
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Rezervasyon Bilgileri</CardTitle>
          <CardDescription>
            Rezervasyon yapmak için aşağıdaki formu doldurun.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            {/* Oda Seçimi */}
            <div className="space-y-2">
              <Label htmlFor="room">Oda Tipi</Label>
              <Select
                value={roomId?.toString()}
                onValueChange={(value) => setRoomId(Number.parseInt(value))}
                required
              >
                <SelectTrigger id="room">
                  <SelectValue placeholder="Oda seçiniz" />
                </SelectTrigger>
                <SelectContent>
                  {rooms.map((room) => (
                    <SelectItem key={room.id} value={room.id.toString()}>
                      {room.name} - {room.price} ₺ / gece
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Tarih Seçimi */}
            <div className="space-y-2">
              <Label>Giriş - Çıkış Tarihi</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                  >
                    {date.from ? (
                      date.to ? (
                        <>
                          {format(date.from, "d MMMM yyyy", { locale: tr })} -{" "}
                          {format(date.to, "d MMMM yyyy", { locale: tr })}
                        </>
                      ) : (
                        format(date.from, "d MMMM yyyy", { locale: tr })
                      )
                    ) : (
                      "Tarih Seçiniz"
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    initialFocus
                    mode="range"
                    defaultMonth={date.from}
                    selected={date}
                    onSelect={(range) => setDate(range as { from: Date; to: Date | undefined })}
                    numberOfMonths={2}
                    locale={tr}
                    fromDate={new Date()}
                  />
                </PopoverContent>
              </Popover>
              {nightCount > 0 && (
                <p className="text-sm text-gray-500">
                  Toplam {nightCount} gece konaklama
                </p>
              )}
            </div>

            {/* Misafir Sayısı */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="adults">Yetişkin Sayısı</Label>
                <Select value={adults} onValueChange={setAdults}>
                  <SelectTrigger id="adults">
                    <SelectValue placeholder="Yetişkin sayısı" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map((num) => (
                      <SelectItem key={num} value={num.toString()}>
                        {num} Yetişkin
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="children">Çocuk Sayısı</Label>
                <Select value={children} onValueChange={setChildren}>
                  <SelectTrigger id="children">
                    <SelectValue placeholder="Çocuk sayısı" />
                  </SelectTrigger>
                  <SelectContent>
                    {[0, 1, 2, 3].map((num) => (
                      <SelectItem key={num} value={num.toString()}>
                        {num} Çocuk
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Kişisel Bilgiler */}
            <div>
              <h3 className="mb-4 text-lg font-medium">Kişisel Bilgiler</h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Ad</Label>
                  <Input id="firstName" placeholder="Adınız" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName">Soyad</Label>
                  <Input id="lastName" placeholder="Soyadınız" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">E-posta</Label>
                  <Input id="email" type="email" placeholder="E-posta adresiniz" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Telefon</Label>
                  <Input id="phone" placeholder="Telefon numaranız" required />
                </div>
              </div>
            </div>

            {/* Ödeme Özeti */}
            {selectedRoom && nightCount > 0 && (
              <div className="rounded-lg bg-gray-50 p-4">
                <h3 className="mb-2 text-lg font-medium">Ödeme Özeti</h3>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>{selectedRoom.name}</span>
                    <span>{selectedRoom.price} ₺ × {nightCount} gece</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span>Toplam Tutar</span>
                    <span>{totalPrice} ₺</span>
                  </div>
                </div>
              </div>
            )}
          </CardContent>

          <CardFooter>
            <Button type="submit" className="w-full" disabled={!date.to || !roomId}>
              Rezervasyon Yap
            </Button>
          </CardFooter>
        </form>
      </Card>

      {/* Onay Dialog */}
      <Dialog open={isConfirmDialogOpen} onOpenChange={setIsConfirmDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rezervasyon Onayı</DialogTitle>
            <DialogDescription>
              Rezervasyonunuz başarıyla alınmıştır.
            </DialogDescription>
          </DialogHeader>

          {selectedRoom && (
            <div className="space-y-4">
              <div className="rounded-lg bg-gray-50 p-4">
                <h3 className="mb-2 font-medium">Rezervasyon Detayları</h3>
                <div className="space-y-2 text-sm">
                  <p><strong>Oda:</strong> {selectedRoom.name}</p>
                  <p>
                    <strong>Tarih:</strong> {date.from && format(date.from, "d MMMM yyyy", { locale: tr })} - {" "}
                    {date.to && format(date.to, "d MMMM yyyy", { locale: tr })}
                  </p>
                  <p><strong>Misafir:</strong> {adults} Yetişkin, {children} Çocuk</p>
                  <p><strong>Toplam Tutar:</strong> {totalPrice} ₺</p>
                </div>
              </div>

              <p className="text-sm text-gray-600">
                Rezervasyon bilgileriniz e-posta adresinize gönderilmiştir. Sorularınız için bizimle iletişime geçebilirsiniz.
              </p>
            </div>
          )}

          <DialogFooter>
            <Button onClick={() => setIsConfirmDialogOpen(false)}>Tamam</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

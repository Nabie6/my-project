"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Contact() {
  const navLinks = [
    { label: "Главная", href: "/" },
    { label: "О нас", href: "/about" },
    { label: "Контакты", href: "/contact" },
  ];

  return (
    <div>
      <Navbar backgroundColor="black" links={navLinks} logo="DemoProject" />

      <main className="p-8 max-w-xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Контакты</h1>
        
        <form className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Имя</label>
            <Input placeholder="Ваше имя" />
          </div>

          <div>
            <label className="block mb-1 font-medium">Email</label>
            <Input type="email" placeholder="email@example.com" />
          </div>

          <div>
            <label className="block mb-1 font-medium">Сообщение</label>
            <Textarea placeholder="Ваше сообщение" />
          </div>

          <Button type="submit">Отправить</Button>
        </form>
      </main>

      <Footer backgroundColor="#222" />
    </div>
  );
}
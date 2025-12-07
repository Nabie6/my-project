import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function About() {
  const navLinks = [
    { label: "Главная", href: "/" },
    { label: "О нас", href: "/about" },
    { label: "Контакты", href: "/contact" },
  ];

  return (
    <div>
      <Navbar backgroundColor="black" links={navLinks} logo="DemoProject" />

      <main className="p-8">
        <h1 className="text-3xl font-bold mb-4">О нас</h1>

        <p className="text-lg text-gray-700 mb-4">
          Добро пожаловать в наше кафе! Мы создаем уютное пространство, где каждый
          может насладиться качественными напитками и десертами. Наша миссия — радовать
          клиентов свежими продуктами, хорошим сервисом и тёплой атмосферой.
        </p>

        <p className="text-gray-700">
          Мы ценим качество, индивидуальный подход и комфорт каждого гостя. Наша команда
          профессионалов работает с любовью к кофе и еде, чтобы каждый визит оставлял
          только положительные впечатления.
        </p>
      </main>

      <Footer backgroundColor="#222" />
    </div>
  );
}
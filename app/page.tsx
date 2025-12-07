import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";

export default function Home() {
  const navLinks = [
    { label: "Главная", href: "/" },
    { label: "О нас", href: "/about" },
    { label: "Контакты", href: "/contact" },
  ];

  return (
    <div>
      <Navbar backgroundColor="black" links={navLinks} logo="DemoModul" />

      <main className="p-8">
        <h1 className="text-3xl font-bold mb-6">Наши товары</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ProductCard
            title="Кофе Американо"
            description="Классический ароматный кофе."
            price="120"
            image="https://images.unsplash.com/photo-1511920170033-f8396924c348"
            category="Напитки"
          />

          <ProductCard
            title="Чизкейк"
            description="Нежный десерт с сыром."
            price="200"
            image="https://www.allrecipes.com/thmb/s4CBuLen23p3m-l01RDpulNSWjA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/ALR-recipe-276074-5-ingredient-no-bake-cheesecake-VAT-hero-01-4x3-60056924030c4e0a910778c6f0b10923.jpg"
            category="Десерты"
          />

          <ProductCard
            title="Пицца Пепперони"
            description="Сытная и вкусная."
            price="450"
            image="https://static.wixstatic.com/media/597497_39dfa709d3d845eeaf43eb692e93b31b~mv2.jpg/v1/fill/w_6240,h_4160,al_c,q_90/Pepperoni%20Pizza_1_compressed.jpg"
            category="Еда"
          />

<ProductCard
            title="Мороженое"
            description="Нежный холодный десерт."
            price="150 "
            image="https://www.southernliving.com/thmb/B74rDMrcDg4M0aXrcopZzDHi0do=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Hot-Fudge_step6_-074-f46b36d441984931b6f9d0b055c8f56b.jpg"
            category="Десерты"
          />

<ProductCard
            title="Горячий шоколад"
            description="Новогодний горячий напиток."
            price="130"
            image="https://mindovermunch.com/wp-content/uploads/2022/12/Starbucks-Peppermint-Hot-Chocolate-1.jpg"
            category="Напитки"
          />

<ProductCard
            title="Суши"
            description="Вкусная и сытная"
            price="750"
            image="https://fusedbyfionauyema.com/wp-content/uploads/2021/02/Fused-by-Fiona-Uyema-Sushi-Q-A-how-to-make-sushi-at-home-500x500.jpg"
            category="Еда"
          />

        </div>
      </main>

      <Footer backgroundColor="#222" />
    </div>
  );
}
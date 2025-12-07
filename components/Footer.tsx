// components/Footer.tsx
interface Column {
  title: string;
  links: { label: string; href: string }[];
}

interface FooterProps {
  backgroundColor?: string;
  columns?: Column[];
}

export default function Footer({ backgroundColor = "#111", columns }: FooterProps) {
  const defaultColumns: Column[] = [
    {
      title: "О компании",
      links: [
        { label: "О нас", href: "/about" },
        { label: "Новости", href: "/news" },
        { label: "Карьера", href: "/career" },
      ],
    },
    {
      title: "Контакты",
      links: [
        { label: "Email: info@example.com", href: "mailto:info@example.com" },
        { label: "Тел: 0702061906", href: "tel:0702061906" },
        { label: "Адрес: БГУ, главный корпус", href: "/contact" },
      ],
    },
    {
      title: "Полезные ссылки",
      links: [
        { label: "Главная", href: "/" },
        { label: "О нас", href: "/about" },
        { label: "GitHub", href: "https://github.com" },
      ],
    },
  ];

  const cols = columns || defaultColumns;

  return (
    <footer
      style={{ backgroundColor }}
      className="text-white py-10 px-6 grid grid-cols-1 md:grid-cols-3 gap-8 mt-10"
    >
      {cols.map((col, idx) => (
        <div key={idx}>
          <h3 className="text-lg font-semibold mb-2">{col.title}</h3>
          <ul className="space-y-1">
            {col.links.map((link, i) => (
              <li key={i}>
                <a href={link.href} className="hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </footer>
  );
}
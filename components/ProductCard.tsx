interface ProductCardProps {
    title: string;
    description: string;
    price: string | number;
    image: string;
    category: string;
  }
  
  export default function ProductCard({ title, description, price, image, category }: ProductCardProps) {
    return (
      <div className="border rounded-xl shadow p-4 hover:shadow-lg transition w-full">
        <img
          src={image}
          alt={title}
          className="w-full h-40 object-cover rounded-md mb-3"
        />
  
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="text-gray-500 text-sm mb-1">{category}</p>
        <p className="text-gray-700 mb-2">{description}</p>
  
        <p className="font-bold text-lg">{price} сом</p>
      </div>
    );
  }
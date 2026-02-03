import ProductCard from "@/components/productcard";

const products = [
  {
    name: "Luxury Lipstick",
    price: "$25",
    image: "/lip.jfif",
  },
  {
    name: "Glow Serum",
    price: "$40",
    image: "/ser.jfif",
  },
  {
    name: "Silk Foundation",
    price: "$30",
    image: "/found.jfif",
  },
];

export default function Products() {
  return (
    <div className="bg-pink-50 min-h-screen p-10">
      <h1 className="text-4xl font-bold text-center mb-12">
        Beauty Collection ✨
      </h1>

      {/* LARGE CARDS */}
      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {products.map((item, index) => (
          <ProductCard key={index} {...item} />
        ))}
      </div>
    </div>
  );
}

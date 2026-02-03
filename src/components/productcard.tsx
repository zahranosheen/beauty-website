type Props = {
  name: string;
  price: string;
  image: string;
};

export default function ProductCard({ name, price, image }: Props) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300">
      
      {/* LARGE IMAGE */}
      <img
        src={image}
        alt={name}
        className="w-full h-87.5 object-cover"
      />

      <div className="p-5">
        <h2 className="text-xl font-semibold">{name}</h2>
        <p className="text-pink-600 font-bold text-lg mt-1">{price}</p>

        <button className="mt-4 w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-lg">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

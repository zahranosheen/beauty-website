export default function Cart() {
  return (
    <div className="min-h-screen bg-pink-50 p-10">
      <h1 className="text-4xl font-bold mb-10 text-center">
        Your Cart 🛒
      </h1>

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 flex gap-8 items-center">
        
        {/* LARGE IMAGE */}
        <img
          src="/lip.jfif"
          alt="product"
          className="w-62.5 h-62.5 object-cover rounded-xl"
        />

        <div className="flex-1">
          <h2 className="text-2xl font-semibold">
            Luxury Lipstick
          </h2>

          <p className="text-pink-600 font-bold text-xl mt-2">
            $25
          </p>

          <button className="mt-4 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg">
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

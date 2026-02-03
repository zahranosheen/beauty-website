import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-pink-600 text-white px-6 py-4 flex justify-between">
      <h1 className="text-2xl font-bold">BeautyStore</h1>

      <div className="space-x-6">
        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
        <Link href="/cart">Cart</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}

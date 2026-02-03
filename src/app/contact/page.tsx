export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-pink-50">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>

      <form className="flex flex-col gap-4 w-80">
        <input
          className="border p-2 rounded"
          placeholder="Your Name"
        />
        <input
          className="border p-2 rounded"
          placeholder="Your Email"
        />
        <textarea
          className="border p-2 rounded"
          placeholder="Message"
        />

        <button className="bg-pink-600 text-white py-2 rounded">
          Send Message
        </button>
      </form>
    </div>
  );
}

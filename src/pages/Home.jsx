export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-white shadow-lg rounded-2xl p-10 w-[400px] text-center">
        <h1 className="text-2xl font-bold text-gray-800">
          Pixel Perfect Clone
        </h1>
        <p className="text-gray-600 mt-3">
          Your project is ready with React + TailwindCSS (JavaScript)
        </p>

        <button className="mt-6 bg-black text-white px-6 py-2 rounded-xl hover:bg-gray-800">
          Get Started
        </button>
      </div>
    </div>
  );
}

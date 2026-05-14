import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white text-center px-6">

      <h1 className="text-7xl font-bold text-yellow-500">
        404
      </h1>

      <p className="mt-6 text-gray-400 text-lg">
        Page Not Found
      </p>

      <Link
        href="/"
        className="mt-8 bg-yellow-500 text-black px-8 py-4 rounded-2xl font-semibold"
      >
        Go Home
      </Link>

    </div>
  );
}
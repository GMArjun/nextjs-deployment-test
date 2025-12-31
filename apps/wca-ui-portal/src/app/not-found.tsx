import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center bg-gray-50 text-center">
      <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
      <p className="text-gray-600 mb-6">Page not found</p>
      <Link
        href="/"
        className="text-gxs-nebula-500 hover:text-gxs-cosmos-100 font-semibold"
      >
        Go back home
      </Link>
    </div>
  );
}

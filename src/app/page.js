export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <h1 className="mb-4 text-4xl font-bold text-gray-800">Welcome! 🚀</h1>
        <p className="mb-6 text-gray-600">
          Your Next.js + Tailwind CSS project is ready.
        </p>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="h-2 w-2 rounded-full bg-green-500"></span>
            Next.js 16 (App Router)
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="h-2 w-2 rounded-full bg-green-500"></span>
            React 19
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="h-2 w-2 rounded-full bg-green-500"></span>
            Tailwind CSS v4
          </div>
        </div>
        <button className="mt-6 w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition duration-200 hover:bg-blue-700">
          Get Started
        </button>
      </div>
    </main>
  );
}

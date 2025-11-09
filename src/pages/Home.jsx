export default function Home() {
  return (
    <div className="h-[calc(100vh-64px)] flex flex-col items-center justify-center text-center px-6 bg-gray-50 dark:bg-gray-800 transition">
      <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
        أهلا بك في موقعنا 👋
      </h1>

      <p className="text-lg text-gray-600 dark:text-gray-300 max-w-xl mb-6">
        هذا موقع تجريبي جميل تم بناؤه باستخدام React + Vite + Tailwind.
      </p>

      <button className="px-6 py-3 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-700 transition">
        ابدأ الآن
      </button>
    </div>
  );
}
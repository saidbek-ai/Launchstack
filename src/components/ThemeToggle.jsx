export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        onClick={toggleTheme}
        className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 shadow-lg hover:ring-2 ring-blue-500 transition"
      >
        {theme === "dark" ? "☀️" : "🌙"}
      </button>
    </div>
  );
}

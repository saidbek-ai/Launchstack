import ThemeToggle from "./components/ThemeToggle";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="bg-white dark:bg-gray-900 text-gray-800 dark:text-white transition-colors duration-500">
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

      {/* HERO */}
      <header className="relative overflow-hidden bg-white dark:bg-gray-900 py-20 md:py-32 border-b dark:border-gray-800">
        {/* Modern "Mesh" Gradient Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-white dark:from-blue-900/20 dark:to-gray-900" />
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-200/30 blur-[100px] dark:bg-blue-500/10" />
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-indigo-200/20 blur-[80px] dark:bg-indigo-500/10" />
        </div>

        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 mb-4 bg-blue-100 dark:bg-blue-900/30 px-3 py-1 inline-block rounded-full">
            LAUNCHSTACK: BUILD, SCALE, SUCCEED.
          </h1>

          <h2 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            Stop Dreaming,
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500 dark:from-blue-400 dark:to-indigo-300">
              Start Launching.
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            We are your end-to-end partner for{" "}
            <span className="text-gray-900 dark:text-gray-200 font-semibold">
              SaaS development
            </span>
            , delivering validated prototypes and production-ready applications.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="w-full sm:w-auto inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl text-lg shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1 transition-all"
            >
              💡 Get a Free Consultation
            </a>

            <a
              href="#services"
              className="w-full sm:w-auto inline-block text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-semibold py-4 px-8 text-lg transition-colors"
            >
              See Our Services →
            </a>
          </div>
        </div>
      </header>

      {/* SERVICES */}
      <section id="services" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12">
            🗺️ Our Three-Step SaaS Launch Process
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              ["PLAN", "Product Strategy & Roadmapping"],
              ["BUILD", "Full Stack & Design Implementation"],
              ["SCALE", "Secure Launch & Growth Support"],
            ].map(([step, title], i) => (
              <div
                key={i}
                className="p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg border dark:border-gray-700 hover:shadow-blue-500/20 transition"
              >
                <div className="text-4xl text-blue-600 dark:text-blue-400 mb-4">
                  {i + 1}. {step}
                </div>
                <h4 className="text-xl font-semibold mb-2">{title}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  High-quality execution with modern scalable architecture.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-gray-200 dark:bg-gray-800 py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-extrabold mb-4">
            Ready to Build Your Next Unicorn?
          </h3>

          <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
            Stop wasting time with slow agencies and unpredictable freelancers.
          </p>

          <a
            href="mailto:contact@launchstack.com"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-lg text-xl shadow-2xl hover:scale-105 transition"
          >
            Let's Discuss Your Product Idea
          </a>

          <p className="text-gray-500 dark:text-gray-500 mt-6 text-sm">
            © 2025 LaunchStack Inc. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

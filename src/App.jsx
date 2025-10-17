import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const showNav = location.pathname !== "/";
  const showFooter = location.pathname !== "/";

  return (
    <div
      className="min-h-screen  bg-orange-900 text-zinc-100"
      style={{
        backgroundImage:
          "url('https://media.allure.com/photos/6258aae770915e0a02f48f87/16:9/w_1920,c_limit/Zodiac%20glyphs%20on%20a%20chart%20against%20a%20starry%20sky-Misconceptions%20.jpg')",
      }}
    >
      {showNav && (
        <header className="sticky top-0 z-10 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur supports-[backdrop-filter]:bg-zinc-950/60">
          <div className="mx-auto max-w-4xl px-4 py-4  flex items-center justify-between">
            <Link to="/list" className="text-2xl font  text-white">
              Jyot🪔
              <p className="text-zinc-300 text-xs font-light">
                powered by Jotish.in
              </p>
            </Link>
            <nav className="flex px-3 rounded-lg  bg-amber-700 items-center gap-5 py-1  shadow-lg border border-amber-800 ">
              <Link
                to="/list"
                className=" px-2 rounded-lg hover:text-amber-400"
              >
                Horoscope
              </Link>
              <Link
                to="/chart"
                className=" px-2 rounded-lg hover:text-amber-400"
              >
                Birth Chart
              </Link>
              <Link
                to="/astro"
                className=" px-2 rounded-lg hover:text-amber-400"
              >
                Astrologer
              </Link>
            </nav>
            <button
              onClick={() => navigate("/")}
              className="rounded-lg text-sm bg-amber-800 px-3 py-1.5 hover:bg-amber-700"
            >
              Logout
            </button>
          </div>
        </header>
      )}

      <main className="mx-auto max-w-5xl px-4">
        <Outlet />
      </main>

      {showFooter && (
        <footer className="sticky top-0 z-10 border-b border-zinc-800 bg-zinc-950/60 backdrop-blur supports-[backdrop-filter]:bg-zinc-950/60">
          <div className="mx-auto max-w-4xl px-4 py-4  flex items-center  justify-between ">
            <Link
              to="/list"
              className="text-2xl font  text-center text-zinc-300"
            >
              Jyot🪔
              <p className="text-amber-600 text-xs font-light">
                powered by Jotish.in
              </p>
            </Link>
            <span className="text-sm text-gray-500 sm:text-center">
              © 2025
              <a
                href="https://www.linkedin.com/in/kreeti-sharma-353072195/"
                className="hover:underline"
              >
                kreetisharma
              </a>
              . All Rights Reserved.
            </span>

            <div className="flex justify-center gap-6">
              <a
                href="https://www.jotish.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-amber-700 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10
                10-4.48 10-10S17.52 2 12 2Zm0 18a8 8 0 0 1-7.94-7h3.02a10.96 10.96 0 0 0 1.48 4.8A8.03 8.03 0 0 1 12 20Zm-4.1-9H4.06a8 8 0 0 1 7.94-7c-1.62 1.38-2.93 3.84-4.1 7ZM13 4.06a8 8 0 0 1 7.94 7h-3.02a10.96 10.96 0 0 0-1.48-4.8A8.03 8.03 0 0 1 13 4.06ZM12 20c1.62-1.38 2.93-3.84 4.1-7h3.84a8 8 0 0 1-7.94 7ZM14.9 11H9.1c1.17-3.16 2.48-5.62 4.9-7 1.43 1.03 2.73 2.92 3.77 7Z"
                  />
                </svg>
                <span className="sr-only">Website</span>
              </a>

              <a
                href="https://linkedin.com/in/kreeti-sharma-353072195/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-amber-700 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                >
                  <path
                    d="M19 0h-14C2.238 0 0 2.238 0 5v14c0 2.762 
                      2.238 5 5 5h14c2.762 0 5-2.238 5-5V5c0-2.762-2.238-5-5-5zM8.339 
                      19H5.337V9h3.002v10zM6.838 7.672c-.959 
                      0-1.735-.777-1.735-1.735s.776-1.735 
                      1.735-1.735 1.735.776 1.735 1.735-.776 1.735-1.735 
                      1.735zM20 19h-3v-5.356c0-1.276-.025-2.916-1.776-2.916-1.778 
                      0-2.051 1.39-2.051 2.827V19h-3V9h2.879v1.366h.041c.401-.758 
                      1.379-1.556 2.841-1.556 3.04 0 3.606 2.002 
                      3.606 4.607V19z"
                  />
                </svg>
                <span className="sr-only">LinkedIn</span>
              </a>
              <a
                href="https://github.com/kreeti1210"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-amber-700 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 0C5.37 0 0 5.37 0 12c0 
                    5.3 3.438 9.8 8.205 11.385.6.113.82-.26.82-.577 
                    0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.082-.73.082-.73 
                    1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 
                    2.807 1.304 3.49.997.108-.776.42-1.305.762-1.605-2.665-.303-5.466-1.334-5.466-5.931 
                    0-1.31.468-2.38 1.236-3.22-.123-.303-.536-1.523.117-3.176 
                    0 0 1.008-.322 3.3 1.23a11.46 11.46 0 0 1 3.003-.404c1.018.005 
                    2.045.138 3.003.404 2.29-1.552 3.296-1.23 
                    3.296-1.23.655 1.653.242 2.873.12 3.176.77.84 
                    1.235 1.91 1.235 3.22 0 4.61-2.806 5.625-5.479 
                    5.921.43.37.823 1.102.823 2.222 0 1.606-.014 
                    2.903-.014 3.293 0 .32.216.694.825.576C20.565 
                    21.796 24 17.297 24 12c0-6.63-5.373-12-12-12Z"
                  />
                </svg>
                <span className="sr-only">GitHub</span>
              </a>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;

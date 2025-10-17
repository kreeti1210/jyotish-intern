
const Astrologer = () => {
  return (
    <div
      className="min-h-screen bg-center bg-cover flex flex-col items-center pt-10 p-5 bg-zinc-450/30 text-zinc-200"
      style={{
        backgroundImage:
          "url('https://media.allure.com/photos/6258aae770915e0a02f48f87/16:9/w_1920,c_limit/Zodiac%20glyphs%20on%20a%20chart%20against%20a%20starry%20sky-Misconceptions%20.jpg')",
      }}
    >
      <div className="w-full justify-center max-w-4xl bg-zinc-950/60 rounded-2xl shadow-xl p-8 border border-amber-600 backdrop-blur-md">
        <h2 className="text-4xl text-center mb-10 font-semibold">
          Meet Your Astrologer
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-8 mt-10">
          <img
            src="/Kreeti.jpg"
            alt="Kreeti Sharma"
            className="w-40 h-40 rounded-full border-4 border-amber-600 shadow-md"
          />

          <div className="text-center md:text-left space-y-3">
            <h3 className="text-2xl font-bold text-amber-600">Kreeti Sharma</h3>
            <p className="text-zinc-300 text-sm italic">
              Certified Astrologer • Occult Gurukul (The Ultimate Astrology
              Course)
            </p>
            <p className="text-zinc-400 leading-relaxed">
              A passionate{" "}
              <span className="text-amber-600 font-medium">astrologer</span> and{" "}
              <span className="text-amber-6600 font-medium">
                frontend developer
              </span>{" "}
              — blending cosmic intuition with modern technology.
              <br />
              Founder & Developer of{" "}
              <span className="text-amber-600">Jyot🪔</span>, a React.js-based
              astrology platform to bring Vedic insights to the digital world.
            </p>

            <div className="flex justify-center md:justify-start mt-4">
              <a
                href="https://www.linkedin.com/in/kreeti-sharma-353072195/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-amber-50 text-amber-700 px-6 py-2 rounded-lg transition-all shadow-lg"
              >
                Contact Me on LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center border-t border-zinc-800 pt-4">
          <p className="text-zinc-400 text-sm">
            “Astrology is not about predicting fate — it’s about understanding
            your inner cosmos.” ✨
          </p>
        </div>
      </div>

      <div className="w-full max-w-4xl mt-8 mb-10 bg-zinc-950 border border-zinc-800 rounded-2xl shadow-lg p-10 text-center backdrop-blur-md">
        <h2 className="text-2xl text-amber-600 font-semibold mb-3">
          🔮 Coming Soon: Our Astrologer Network
        </h2>
        <p className="text-zinc-400 mb-6">
          Soon, you’ll be able to connect with experienced astrologers across
          India — personalized consultations, tarot guidance, and Vedic
          insights, all in one place.
        </p>

        <div className="flex justify-center gap-6">
          <div className="relative group">
            <img
              src="./avatar1.png"
              alt="Astrologer Avatar 1"
              className="h-20 w-20 rounded-full border-2 border-amber-600 shadow-md group-hover:scale-105 transition-transform duration-300"
            />
            <p className="text-xs text-zinc-400 text-center mt-1">Astro Dev</p>
          </div>

          <div className="relative group">
            <img
              src="./avatar2.png"
              alt="Astrologer Avatar 2"
              className="h-20 w-20 rounded-full border-2 border-amber-600 shadow-md group-hover:scale-105 transition-transform duration-300"
            />
            <p className="text-xs text-zinc-400 text-center mt-1">
              Tarot Reader
            </p>
          </div>

          <div className="relative group">
            <img
              src="./avatar3.png"
              alt="Astrologer Avatar 3"
              className="h-20 w-20 rounded-full border-2 border-amber-600 shadow-md group-hover:scale-105 transition-transform duration-300"
            />
            <p className="text-xs text-zinc-400 text-center mt-1">
              Vedic Expert
            </p>
          </div>
        </div>

        <p className="text-sm text-zinc-500 mt-5">Feature launching soon!</p>
      </div>
    </div>
  );
};

export default Astrologer;

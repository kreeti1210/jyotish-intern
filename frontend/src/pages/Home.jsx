import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [horoscope, setHoroscope] = useState([]);
  const [sign, setSign] = useState("");
  const navigate = useNavigate();
  const callapi = () => {
    fetch(`https://api.api-ninjas.com/v1/horoscope?zodiac=${sign}`)
      .then((res) => res.json())
      .then((data) => {
        setHoroscope(data.horoscope);
      })
      .catch((err) => console.error("Failed to fetch horoscope:", err));
  };

  return (
    <>
      <div className="bg-zinc-450/30  flex flex-col items-center justify-center">
        <div className="  flex flex-col  min-h-80 py-10 items-center  justify-center">
          <h1 className="text-5xl font-semibold text-center items-center justify-center  mb-4 text-white">
            Your one Stop AstroHub - JYOT
          </h1>
          <p>Get your personalized Chart, horoscope and much more!</p>

          <div className="flex justify-center items-center gap-6 mt-4 ">
            <button
              onClick={() => navigate("/chart")}
              className="border px-6 py-3 text-bold bg-white text-amber-800 text-xl rounded-2xl hover:bg-amber-50 transition-colors duration-200"
            >
              Get your Kundali
            </button>
            <button
              onClick={() => navigate("/astro")}
              className=" px-6 py-3 text-bold bg-white text-amber-800 text-xl rounded-2xl hover:bg-amber-50 transition-colors duration-200"
            >
              Connect to Astrologer
            </button>
          </div>
        </div>
        <div className="flex flex-col items-center  bg-zinc-950/60 rounded-2xl  px-2 py-4 mb-4 max-w-4xl mx-auto border border-amber-600">
          <h1 className="text-xl font-light mt-2 bg-amber-700 rounded-2xl text-white px-6 py-3 ">
            Calculate your horoscope
          </h1>
          <div className="flex bg-center bg-cover flex-col md:flex-row w-full max-w-5xl justify-center gap-7  px-4 py-6  ">
            <div className="md:w-1/3 bg-black/60 p-6 rounded-2xl shadow-lg flex flex-col items-center text-white ">
              <h2 className="text-xl font-light mb-4">Select Your Zodiac</h2>
              <div className="grid grid-cols-3 gap-5">
                {[
                  { sign: "aries", icon: "♈" },
                  { sign: "taurus", icon: "♉" },
                  { sign: "gemini", icon: "♊" },
                  { sign: "cancer", icon: "♋" },
                  { sign: "leo", icon: "♌" },
                  { sign: "virgo", icon: "♍" },
                  { sign: "libra", icon: "♎" },
                  { sign: "scorpio", icon: "♏" },
                  { sign: "sagittarius", icon: "♐" },
                  { sign: "capricorn", icon: "♑" },
                  { sign: "aquarius", icon: "♒" },
                  { sign: "pisces", icon: "♓" },
                ].map((z) => (
                  <button
                    key={z.sign}
                    onClick={() => setSign(z.sign)}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl w-18 h-18 text-2xl transition-all
            ${
              sign === z.sign
                ? "bg-amber-600 text-white shadow-lg"
                : "bg-white/10 text-amber-300 hover:bg-amber-500 hover:text-white"
            }`}
                  >
                    <span className="mb-1">{z.icon}</span>
                    <span className="text-sm capitalize">{z.sign}</span>
                  </button>
                ))}
              </div>
              <button
                onClick={callapi}
                className="mt-6 bg-amber-600 hover:bg-amber-500 text-white px-6 py-2 rounded-lg w-full transition-all"
              >
                Get Horoscope
              </button>
            </div>

            <div className="md:w-2/3 bg-black/60 p-6 px-8 rounded-2xl shadow-lg text-white flex flex-col">
              <h3 className="text-2xl font-light mb-4 text-center capitalize">
                Your {sign} Horoscope Today
              </h3>
              {horoscope?.length > 0 ? (
                <p className="text-gray-100 text-lg text-justify leading-relaxed">
                  {horoscope}
                </p>
              ) : (
                <p className="text-gray-400 text-sm tight   items-center text-justify justify-center">
                  Your horoscope will appear here once you select your zodiac
                  and click "Get Horoscope".
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;

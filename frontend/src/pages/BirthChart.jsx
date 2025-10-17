import { useEffect, useState } from "react";

export default function BirthChart() {
  const [formData, setFormData] = useState({
    year: "",
    month: "",
    date: "",
    hours: "",
    minutes: "",
    latitude: "",
    longitude: "",
    timezone: "",
  });
  const [planets, setPlanets] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [locationSuggestions, setLocationSuggestions] = useState([]);
  useEffect(() => {
    const fetchLocations = async () => {
      if (locationQuery.length < 3) return; 
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${locationQuery}`
        );
        const data = await res.json();
        setLocationSuggestions(data.slice(0, 5)); // show top 5 results
      } catch (err) {
        console.error("Error fetching locations:", err);
      }
    };
    const delayDebounce = setTimeout(fetchLocations, 300); 
    return () => clearTimeout(delayDebounce);
  }, [locationQuery]);

  const handleLocationSelect = (place) => {
    setFormData((prev) => ({
      ...prev,
      latitude: place.lat,
      longitude: place.lon,
    }));
    setLocationQuery(place.display_name);
    setLocationSuggestions([]);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setSubmitted(true);

    const payload = {
      ...formData,
      year: Number(formData.year),
      month: Number(formData.month),
      date: Number(formData.date),
      hours: Number(formData.hours),
      minutes: Number(formData.minutes),
      seconds: 0,
      latitude: Number(formData.latitude),
      longitude: Number(formData.longitude),
      timezone: Number(formData.timezone),
      config: {
        observation_point: "topocentric",
        ayanamsha: "lahiri",
      },
    };

    try {
      const res = await fetch("https://json.freeastrologyapi.com/planets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": import.meta.env.VITE_FREE_ASTRO_KEY,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.output && Array.isArray(data.output)) {
        const planetData = data.output[1];
        setPlanets(Object.entries(planetData));
      } else {
        throw new Error("Unexpected API response");
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b rounded-xl text-white flex flex-col items-center py-10 px-6 mb-6">
      <div className="  bg-zinc-950/60  border border-amber-600 rounded-2xl p-8 w-full max-w-4xl shadow-lg">
        <h2 className="text-3xl font-medium text-center mb-2 text-zinc-200">
          Birth Chart Analysis Form
        </h2>
        <p className="text-center text-sm italic text-zinc-400">
          Fill up following details and Submit to get your chart.
        </p>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-4 mb-8 px-5 py-3  text-black "
        >
          <div className="col-span-2 relative">
            <label className="block text-white font-light ml-1 mb-1">
              Name
            </label>
            <input
              type="text"
              // placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg p-2 border border-amber-500 text-white focus:outline-none focus:ring-1 focus:ring-amber-400"
            />
          </div>

          <div className="col-span-2 relative">
            <label className="block text-white font-light ml-1 mb-1">
              Location
            </label>
            <input
              type="text"
              // placeholder="Search your birth place"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              className="w-full rounded-lg p-2  border border-amber-500 text-white focus:outline-none focus:ring-1 focus:ring-amber-400"
            />
            {locationSuggestions.length > 0 && (
              <ul className="absolute z-10 bg-zinc-700 text-white w-full rounded-lg  shadow-lg max-h-48 overflow-y-auto">
                {locationSuggestions.map((place, idx) => (
                  <li
                    key={idx}
                    onClick={() => handleLocationSelect(place)}
                    className="px-3 py-2 hover:bg-amber-500 hover:text-black cursor-pointer transition-all"
                  >
                    {place.display_name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {[
            { label: "Year", name: "year" },
            { label: "Month", name: "month" },
            { label: "Date", name: "date" },
            { label: "Hours", name: "hours" },
            { label: "Minutes", name: "minutes" },
            { label: "Latitude", name: "latitude" },
            { label: "Longitude", name: "longitude" },
            { label: "Timezone", name: "timezone" },
          ].map((field) => (
            <div key={field.name}>
              <label className="block text-white font-light ml-1 mb-1">
                {field.label}
              </label>
              <input
                type="text"
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                className="w-full rounded-lg p-2  border border-amber-500 text-white focus:outline-none focus:ring-1 focus:ring-amber-400"
                required
              />
            </div>
          ))}

          <div className="col-span-2 flex justify-center mt-4">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 rounded-xl bg-amber-600 text-white font-semibold hover:bg-amber-600 transition-all disabled:opacity-50"
            >
              {loading ? "Fetching..." : "Submit Data"}
            </button>
          </div>
        </form>

        {submitted && (
          <div
            className="bg-cover px-7 py-2 rounded-2xl"
            style={{
              backgroundImage:
                "url('https://media.allure.com/photos/6258aae770915e0a02f48f87/16:9/w_1920,c_limit/Zodiac%20glyphs%20on%20a%20chart%20against%20a%20starry%20sky-Misconceptions%20.jpg')",
            }}
          >
            <h3 className="text-2xl font-semibold text-center text-amber-500 px-2 py-2  mb-4">
              {name.length > 0
                ? ` ${name}'s Planetary Positions`
                : "Planetary Positions"}
            </h3>

            {error ? (
              <p className="text-amber-500 text-center">Error: {error}</p>
            ) : loading ? (
              <p className="text-center text-zinc-400">Loading chart...</p>
            ) : planets.length > 0 ? (
              <div className="grid grid-cols-2 gap-6 text-white">
                {planets.map(([name, details]) => (
                  <div
                    key={name}
                    className="border border-zinc-700 rounded-xl bg-zinc-900/40 p-4 hover:border-amber-600 transition-all"
                  >
                    <h3 className="font-semibold text-lg text-amber-500 mb-2">
                      {name}
                    </h3>
                    <p>
                      <strong>Sign:</strong> {details.current_sign}
                    </p>
                    <p>
                      <strong>Degree:</strong>{" "}
                      {details.normDegree ? details.normDegree.toFixed(2) : "—"}
                      °
                    </p>
                    <p>
                      <strong>Retrograde:</strong>{" "}
                      {details.isRetro === "true" ? "Yes" : "No"}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-zinc-400">
                Fill in details and click Submit to view chart.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

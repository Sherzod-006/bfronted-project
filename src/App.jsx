import { useState } from "react";

const App = () => {
  const apiKey = "86ea7031981b20c0642432af1c8cb5bc";
  const [weatherDescription, setWeatherDescription] = useState("");
  const [weatherTemp, setWeatherTemp] = useState("");
  const [weatherFeelsLike, setWeatherFeelsLike] = useState("");
  const [weatherLocation, setWeatherLocation] = useState("");
  const [weatherWindSpeed, setWeatherWindSpeed] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    try {
      fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${e.target[0].value}&appid=${apiKey}&units=metric`
      )
        .then((res) => res.json())
        .then((data) => {
          setWeatherDescription(data.weather[0].description);
          setWeatherTemp(data.main.temp);
          setWeatherFeelsLike(data.main.feels_like);
          setWeatherLocation(`${data.name}, ${data.sys.country}`);
          setWeatherWindSpeed(data.wind.speed);
        });
    } catch (error) {
      console.log(error);
    }
    e.target[0].value = "";
  };

  return (
    <main className="bg-blue-200 w-1/2 md:h-150 mx-auto mt-10 border-none rounded-4xl shadow-2xl flex flex-col items-center px-4 py-8">
      <h1 className="text-1xl md:text-3xl font-bold">Weather App</h1>
      <div className="flex space-x-4 mt-4">
        <h1 className="text-4xl md:text-7xl font-extrabold">{weatherTemp}</h1>
        <h1 className="text-4xl md:text-7xl font-extrabold">°C</h1>
      </div>
      <div className="flex flex-col md:flex-row justify-between w-1/2 mt-2 md:mt-5">
        <section className="flex">
          <p className="font-bold">Feels like:</p>
          <p>{weatherFeelsLike}</p>
          <p>°C</p>
        </section>
        <section className="flex md:mt-0 mt-2">
          <p>
            <i className="fa-solid fa-wind"></i>
          </p>
          <p>{weatherWindSpeed}</p>
        </section>
      </div>
      <section className="flex flex-col md:flex-row justify-between w-1/2 md:w-2/3 mt-2 md:mt-5">
        <div>
          <h1 className="text-1xl font-bold">Description:</h1>
          <p>{weatherDescription}</p>
        </div>
        <div className="md:mt-0 mt-2">
          <h1 className="text-1xl font-bold">Location</h1>
          <p>{weatherLocation}</p>
        </div>
      </section>
      <section className="mt-6 md:mt-20 w-2/3">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Enter the location"
            className="outline-none w-full p-3 rounded-2xl bg-amber-300"
          />
          <button className="outline-none w-full font-bold text-1xl text-white mt-5 p-3 rounded-2xl bg-orange-500 hover:bg-orange-600">
            Search
          </button>
        </form>
      </section>
    </main>
  );
};

export default App;

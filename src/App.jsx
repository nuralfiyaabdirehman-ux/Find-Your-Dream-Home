import Navbar from "./components/Navbar";
import SearchBox from "./components/SearchBox";
import hero from "./assets/hero image 1.svg";

function App() {
  return (
    <div className="min-h-screen bg-white font-['Montserrat'] text-[#2C1B13]">
      <div className="bg-[#FFF7F2]">
        <Navbar />

        <section className="mx-auto grid max-w-[1440px] items-center gap-8 px-6 pb-24 md:px-12 lg:grid-cols-[2fr_3fr] lg:pl-[104px] lg:pr-12">
          <div>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl xl:text-6xl">
              Find Your <br /> Dream Home
            </h1>
            <p className="mt-6 max-w-sm font-bold leading-7">
              Explore our curated selection of exquisite properties
              meticulously tailored to your unique dream home vision
            </p>
            <button className="mt-10 h-[58px] w-[176px] rounded-md bg-[#2C1B13] font-semibold cursor-pointer hover:bg-[#4A3126] text-white">
              Sign up
            </button>
          </div>

          <img src={hero} alt="Dream home" className="w-full" />
        </section>
      </div>

      <main>
        <SearchBox />
      </main>
    </div>
  );
}

export default App;
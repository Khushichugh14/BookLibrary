import { useState } from "react";
import { useNavigate } from "react-router";
import BgVideo from "../assets/bg_video.mp4";

const Hero = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set("searchTerm", searchTerm);
    navigate(`/search?${urlParams.toString()}`);
  };

  return (
    <section className="relative h-[70vh] md:h-[80vh] lg:h-[90vh] w-full overflow-hidden text-[#FFFCF2]">
      {/* Background video */}
      <video
        className="absolute inset-0 h-full w-full object-cover -z-20"
        autoPlay
        loop
        muted
      >
        <source src={BgVideo} type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#252422]/80 -z-10" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-4 md:px-8">
        <div className="w-full max-w-5xl text-center">
          <h1 className="text-3xl md:text-4xl lg:text-6xl font-semibold leading-snug">
            Share your <span className="text-[#EB5E28]">favorite</span> books
            and <span className="text-[#EB5E28]">discover</span> new ones from
            readers like you.
          </h1>

          {/* Search bar */}
          <form
            onSubmit={handleSubmit}
            className="mt-6 mx-auto flex w-full max-w-2xl text-base lg:text-lg"
          >
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="e.g. Purple hibiscus"
              className="flex-1 px-3 py-2 md:py-2.5 rounded-l-lg bg-[#FFFCF2] text-[#252422] placeholder:text-gray-600 outline-none"
            />
            <button
              type="submit"
              className="px-4 md:px-5 py-2 md:py-2.5 rounded-r-lg bg-[#403D39] border border-white font-semibold hover:bg-[#EB5E28] transition"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Hero;

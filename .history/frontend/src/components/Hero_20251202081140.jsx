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
    <section className="relative isolate h-[70vh] md:h-[80vh] lg:h-[90vh] w-full overflow-hidden text-[#FFFCF2]">

      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover -z-20"
        autoPlay
        loop
        muted
      >
        <source src={BgVideo} type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 -z-10" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center max-w-5xl mx-auto">
        
        <h1 className="text-3xl md:text-4xl lg:text-6xl font-semibold leading-snug">
          Share your <span className="text-[#EB5E28]">favorite</span> books and{" "}
          <span className="text-[#EB5E28]">discover</span> new ones from readers
          like you.
        </h1>

        {/* Search bar */}
        <form
          onSubmit={handleSubmit}
          className="mt-6 w-full max-w-xl flex border border-white rounded-lg overflow-hidden bg-[#FFFCF2]"
        >
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="e.g. Purple hibiscus"
            className="flex-1 px-3 py-2 text-[#252422] placeholder:text-gray-600 outline-none"
          />
          <button
            type="submit"
            className="px-4 bg-[#403D39] text-white font-semibold hover:bg-[#EB5E28] transition"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
};

export default Hero;

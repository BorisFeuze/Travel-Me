import { useEffect, useState, useRef } from "react";
import { Search } from "lucide-react";

import {
  // Heroheader,
  // Features,
  TopHosts,
  // Continents,
  // Requiredskills,
  // Joinus,
  // Footer,
  JobFilterCard,
  InfoBox,
} from "@/components/UI";
// import RightPanel from "@/components/UI/RightPanel";
import JobSectionsTabs from "@/components/UI/JobSelectionTab";
import video from "@/assets/images/Video_TravlME.mp4";

const Home = () => {
  const [loading, setLoading] = useState(true);
   const jobFilterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fetch data or perform any side effects here
    setLoading(false);
  }, []);

  const scrollToJobs = () => {
    if (jobFilterRef.current) {
      jobFilterRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen">
      <div className="
          w-screen 
          relative left-1/2 right-1/2 -mx-[50vw]
          mb-4 overflow-hidden shadow-md
        ">
        {/* Video */}
        <video
          src={video} 
          autoPlay
          loop
          muted
          playsInline
          className="w-full object-cover"
        ></video>

        <div className="absolute inset-0 flex items-start justify-center pt-[70px] sm:pt-[80px] md:pt-[80px] lg:pt-[150px]">
          <div className="flex flex-col text-center">
            <h2
              className="
                text-[22px] sm:text-[28px] md:text-5xl lg:text-6xl
                font-semibold
                bg-blue-400
                bg-clip-text text-transparent
                drop-shadow-[0_0_0.2px_black]
                leading-tight
              "
            >
              Your next adventure starts here!
            </h2>
            <h2
              className="
                text-[18px] sm:text-[20px] md:text-3xl lg:text-4xl
                font-semibold mt-3
                bg-blue-400
                bg-clip-text text-transparent
                drop-shadow-[0_0_0.2px_black]
                leading-snug
              "
            >
              Find the perfect job for your journey
            </h2>

            {/* Call-to-Action Button */}
            <div className="mt-6 flex justify-center">
              <button
                onClick={scrollToJobs}
                className="
                  inline-flex items-center gap-2
                  bg-white/90 hover:bg-white/100
                  text-gray-800 font-semibold
                  py-2 px-4 sm:py-3 sm:px-6 md:py-4 md:px-8
                  rounded-full shadow-lg
                  transition-all duration-300
                  hover:scale-105
                "
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5 md:w-5 md:h-5" />
                Start Now
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* NAV placeholder */}

      {/* HERO */}
      {/* <Heroheader
        eyebrow="Travele & Work"
        title="Explore the World by Travel-Me"
        // subtitle="Discover your next adventure during working hours!"
        // primaryCta={{ label: "Explore now", href: "/countrylist" }}
        primaryCta={{ label: "Explore now" }}
        align="center"
        bgImageUrl={heroBg} // ← pass the imported URL
        overlayOpacity={0.45}
        media={{ type: "image", src: heroBg, alt: "Travel dashboard preview" }} // ← same here
      /> */}

      {/* add main Features Section */}
      {/* <Features /> */}
      <InfoBox />

      <div ref={jobFilterRef}></div>
        <JobFilterCard />


      {/* Top hosts Scroller */}
      {/* Display Continents */}

      <TopHosts />
      {/* Required skills/WORK TAGS */}
      <JobSectionsTabs/>

      {/* Join Us Section */}
      {/* <Joinus /> */}

      {/* FOOTER */}
      {/* <Footer /> */}
    </div>
  );
};

export default Home;
import { Globe2, Trees, Users, HeartHandshake } from "lucide-react";
import Culture from "@/assets/images/InfoBox/Travel-Culture.jpg";
import Freedom from "@/assets/images/InfoBox/Travel-Freedom.jpg";
import Nature from "@/assets/images/InfoBox/Travel-Nature.jpg";

const InfoBox = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-15 grid gap-12">

      {/* ABOUT US SECTION */}
      <section className="rounded-3xl bg-white/80 backdrop-blur-md p-12 shadow-lg text-center flex flex-col items-center gap-6">
        <h2 className="text-[1.9rem] sm:text-[1.9rem] md:text-[1.9rem] lg:text-[1.9rem] font-extrabold text-slate-900">
          About Us
        </h2>
        <p className="text-[1.2rem] sm:text-[1.25rem] md:text-[1.25rem] lg:text-[1.25rem] leading-relaxed text-slate-700 max-w-4xl">
          We are a team of passionate travelers connecting people and cultures worldwide. Hosts share job opportunities and volunteers can discover, collaborate and learn, all completely free. Our mission is to foster cultural exchange, inspire curiosity, and bring people closer to the diversity of our world.
        </p>
      </section>

      {/* ROW 1 – Bild + gleiche hohe Textbox */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Bild */}
        <div className="col-span-2 rounded-3xl overflow-hidden shadow-lg h-80">
          <img src={Freedom} className="w-full h-full object-cover" />
        </div>

        {/* Textbox – gleiche Höhe h-80 */}
        <div className="rounded-3xl bg-rose-100 p-8 shadow-lg flex flex-col justify-between h-80">
          <div className="w-14 h-14 rounded-2xl bg-white/80 backdrop-blur border border-white/40 shadow-sm flex items-center justify-center">
            <Globe2 className="w-7 h-7 text-red-500" />
          </div>

          <h3 className="text-[1.9rem] leading-tight font-extrabold text-slate-800 tracking-tight">
            Work & Travel Freedom
          </h3>

          <div className="h-[2px] w-12 bg-red-300/60 rounded-full"></div>

          <p className="text-[1.25rem] leading-relaxed text-slate-700 font-medium">
            Experience the freedom of exploring new places while creating an impact.
          </p>
        </div>

      </div>

      {/* ROW 2 – 3-teiliger Puzzle-Block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Textbox – gleiche Höhe */}
        <div className="rounded-3xl bg-green-100 p-10 shadow-lg flex flex-col justify-between h-80">
          <div className="w-14 h-14 rounded-2xl bg-white/80 backdrop-blur border border-white/40 shadow-sm flex items-center justify-center">
            <Trees className="w-7 h-7 text-green-600" />
          </div>

          <h3 className="text-[1.9rem] leading-tight font-extrabold text-slate-800 tracking-tight">
            Nature Adventures
          </h3>

          <div className="h-[2px] w-12 bg-green-300/60 rounded-full"></div>

          <p className="text-[1.25rem] leading-relaxed text-slate-700 font-medium">
            Work in forests, beaches and mountains all around the world.
          </p>
        </div>

        {/* Bild in der Mitte */}
        <div className="col-span-1 rounded-3xl overflow-hidden shadow-lg h-80">
          <img src={Nature} className="w-full h-full object-cover" />
        </div>

        {/* Textbox – gleiche Höhe */}
        <div className="rounded-3xl bg-purple-100 p-10 shadow-lg flex flex-col justify-between h-80">
          <div className="w-14 h-14 rounded-2xl bg-white/80 backdrop-blur border border-white/40 shadow-sm flex items-center justify-center">
            <HeartHandshake className="w-7 h-7 text-purple-600" />
          </div>

          <h3 className="text-[1.9rem] leading-tight font-extrabold text-slate-800 tracking-tight">
            Community & Impact
          </h3>

          <div className="h-[2px] w-12 bg-purple-300/60 rounded-full"></div>

          <p className="text-[1.25rem] leading-relaxed text-slate-700 font-medium">
            Support local projects and create meaningful change.
          </p>
        </div>

      </div>

      {/* ROW 3 – Textbox + breites Bild */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Textbox – gleiche Höhe wie Bild (h-96) */}
        <div className="rounded-3xl bg-orange-100 p-10 shadow-lg flex flex-col justify-between h-96">
          <div className="w-14 h-14 rounded-2xl bg-white/80 backdrop-blur border border-white/40 shadow-sm flex items-center justify-center">
            <Users className="w-7 h-7 text-orange-600" />
          </div>

          <h3 className="text-[1.9rem] leading-tight font-extrabold text-slate-800 tracking-tight">
            Cultural Exchange
          </h3>

          <div className="h-[2px] w-12 bg-orange-300/60 rounded-full"></div>

          <p className="text-[1.25rem] leading-relaxed text-slate-700 font-medium">
            Meet people from all around the world and share unforgettable experiences.
          </p>
        </div>

        {/* breites Bild */}
        <div className="col-span-2 rounded-3xl overflow-hidden shadow-lg h-96">
          <img src={Culture} className="w-full h-full object-cover" />
        </div>

      </div>

    </div>
  );
};

export default InfoBox;

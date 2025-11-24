import { useEffect, useState, useCallback } from "react";
import { getAllJobOffers } from "@/data";
import Filters from "./Filters";
import { MessageSquare } from "lucide-react";
import { useNavigate } from "react-router";
import { useAuth } from "@/context";

type JobOffersListProps = {
  initial?: Partial<{
    continent: string;
    country: string;
    location: string;
    skills: string[];
  }>;
};

// skeleton (versione più piccola)
const JobCardSkeleton = () => (
  <div className="bg-white border rounded-xl overflow-hidden shadow-sm animate-pulse flex flex-col">
    <div className="w-full aspect-[16/10] bg-slate-200" />
    <div className="p-3 space-y-2 flex-1 flex flex-col">
      <div className="h-3.5 bg-slate-200 rounded w-2/3" />
      <div className="h-3 bg-slate-200 rounded w-1/2" />
      <div className="h-3 bg-slate-100 rounded w-1/3" />
      <div className="flex gap-2 mt-auto">
        <div className="h-7 bg-slate-200 rounded-full flex-1" />
        <div className="h-7 bg-slate-100 rounded-full flex-1" />
      </div>
    </div>
  </div>
);

const JobFilterCard = ({ initial }: JobOffersListProps) => {
  const [jobs, setJobs] = useState<JobData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    skills: [] as string[],
    ...initial,
  });
  const [visibleCount, setVisibleCount] = useState(8);

  const { user } = useAuth();
  const navigate = useNavigate();

  const userName = user?.firstName || "Traveller";
  const userRole = Array.isArray(user?.roles) ? user!.roles[0] : undefined;

  const handleFiltersChange = useCallback((f: any) => {
    setFilters(f);
  }, []);

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        const res = await getAllJobOffers();
        setJobs(res?.jobOffers ?? []);
      } catch (e: any) {
        console.error(e);
        setError(e?.message || "Failed to load job offers.");
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  useEffect(() => {
    setVisibleCount(8);
  }, [filters]);

  const filteredJobs = jobs.filter((job) => {
    if (
      (filters as any).continent &&
      job.continent !== (filters as any).continent
    )
      return false;
    if ((filters as any).country && job.country !== (filters as any).country)
      return false;
    if ((filters as any).location && job.location !== (filters as any).location)
      return false;
    if (filters.skills && filters.skills.length) {
      const needs = Array.isArray(job.needs) ? job.needs : [];
      const allIncluded = filters.skills.every((s) => needs.includes(s));
      if (!allIncluded) return false;
    }
    return true;
  });

  const visibleJobs = filteredJobs.slice(0, visibleCount);

  return (
    <div className="max-w-full bg-white pb-10">
      {/* header */}
      <header className="px-4 pt-12 pb-10 flex justify-start">
      <div
        className="
          inline-flex flex-col gap-4
          bg-gradient-to-br from-slate-50 to-white
          border border-slate-200/50
          rounded-2xl shadow-sm
          px-5 py-6
        "
      >
        {/* Left */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
              Hello {userName}!
            </h1>

            {userRole && (
              <span
                className={`
                  text-[11px] px-3 py-1 rounded-full font-medium tracking-wide
                  shadow-sm border
                  ${
                    userRole === "volunteer"
                      ? "bg-lime-500 text-white border-lime-600"
                      : "bg-blue-400 text-white border-blue-500"
                  }
                `}
              >
                {userRole === "volunteer" ? "Volunteer" : "Host"}
              </span>
            )}
          </div>

          <p className="text-sm sm:text-base text-slate-500">
            Welcome to Travel 👋
          </p>
        </div>
      </div>
    </header>



      {/* filters */}
      <div className="px-3 mb-3">
        <div className="rounded-xl p-3 bg-white border border-slate-100">
          <Filters initial={filters} onChange={handleFiltersChange} />
        </div>
      </div>

      {/* subtitle */}
      <div className="px-3 mb-3 flex items-center justify-between gap-2">
        <h2 className="text-sm sm:text-base font-medium text-black">
          {loading
            ? "Loading results…"
            : `${filteredJobs.length} Job Offers found${
                filteredJobs.length === 1 ? "" : ""
              }`}
        </h2>
      </div>

      {/* jobs */}
      {error ? (
        <div className="text-red-500 px-3 py-10 text-sm text-center">
          {error}
        </div>
      ) : loading ? (
        <div className="px-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <JobCardSkeleton key={i} />
          ))}
        </div>
      ) : visibleJobs.length === 0 ? (
        <p className="text-center text-black py-8 text-sm">
          No job offers match your filters.
        </p>
      ) : (
        <>
          <div className="px-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 mt-10">
            {visibleJobs.map((job) => (
              <article
                key={job._id}
                className="
                  group
                  bg-white/80 
                  backdrop-blur-sm 
                  border border-slate-200 
                  rounded-2xl 
                  overflow-hidden 
                  shadow-sm 
                  flex flex-col
                  transition-all duration-300
                  hover:shadow-xl
                  hover:scale-[1.02]
                  hover:-translate-y-1
                  hover:border-blue-400
                "
              >
                {job.pictureURL?.length ? (
                  <div className="relative w-full aspect-[16/10] bg-slate-200 overflow-hidden">
                    <img
                      src={
                        typeof job.pictureURL[0] === "string"
                          ? (job.pictureURL[0] as string)
                          : URL.createObjectURL(job.pictureURL[0] as File)
                      }
                      alt={job.title}
                      className="
                        absolute inset-0 h-full w-full object-cover
                        transition-transform duration-500
                        group-hover:scale-105
                      "
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="w-full aspect-[16/10] bg-slate-100" />
                )}

                <div className="p-3 flex flex-col gap-1.5 flex-1">
                  <h3 className="text-sm font-semibold text-black line-clamp-1 capitalize">
                    {job.title}
                  </h3>

                  <p className="text-xs text-black capitalize">
                    {job.continent && job.country
                      ? `${job.continent}, ${job.country}`
                      : job.country || job.continent}
                  </p>

                  {job.location ? (
                    <p className="text-[11px] text-slate-500">{job.location}</p>
                  ) : null}

                  <div className="flex flex-wrap gap-1 mt-1 mb-1">
                    {(job.needs || []).slice(0, 3).map((need, i) => (
                      <span
                        key={i}
                        className="
                          px-2 py-0.5 
                          bg-blue-400/90 
                          text-white 
                          rounded-full 
                          text-[10px] 
                          shadow-sm
                        "
                      >
                        {need}
                      </span>
                    ))}
                    {job.needs?.length > 3 && (
                      <span className="text-[10px] text-slate-500 self-center">
                        +{job.needs.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto flex gap-1.5 pt-1">
                    {/* Details button */}
                    <button
                      onClick={() => navigate(`/job/${job._id}`)}
                      className="
                        flex-1 text-xs px-2 py-1.5 rounded-full 
                        bg-black text-white 
                        border border-transparent
                        hover:bg-white hover:text-black hover:border-black
                        transition-all duration-300
                      "
                    >
                      Details
                    </button>

                    {/* Contact button */}
                    <button
                      onClick={() => {
                        if (user?._id) {
                          navigate("/chat", {
                            state: {
                              to: job.userProfileId,
                              jobId: job._id,
                            },
                          });
                        } else {
                          navigate("/login");
                        }
                      }}
                      className="
                        flex-1 flex items-center justify-center gap-1 
                        text-xs px-2 py-1.5 rounded-full 
                        bg-slate-100 text-black
                        hover:bg-black hover:text-white 
                        transition-all duration-300
                      "
                    >
                      <MessageSquare className="w-3 h-3" />
                      Contact
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>


          {visibleCount < filteredJobs.length && (
          <div className="flex justify-center pt-6">
            <button
              onClick={() => setVisibleCount((prev) => prev + 8)}
              className="
                px-6 py-2.5
                text-sm font-medium
                rounded-full
                bg-white/80
                border border-slate-200
                text-slate-900
                backdrop-blur-sm
                shadow-sm
                transition-all duration-300
                hover:shadow-lg
                hover:scale-[1.03]
                hover:-translate-y-0.5
              "
            >
              Show more...
            </button>
          </div>
        )}

        </>
      )}
    </div>
  );
};

export default JobFilterCard;

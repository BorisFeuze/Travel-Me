import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUsers } from "@/data";
import CardHost from "./CardHost";

type HostSummary = {
  _id: string;
  firstName: string;
  email: string;
};

const TopHosts = () => {
  const [displayedHosts, setDisplayedHosts] = useState<HostSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const dataUsers = await getUsers();
        const filteredHost = dataUsers.users.filter((u: { roles: string[] }) =>
          u.roles.includes("host")
        );
        setDisplayedHosts(filteredHost);
      } catch {
        setError("Error fetching top hosts");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <section className="mx-auto w-full px-4 pt-16 pb-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-400">
                Discover
              </p>
              <h2 className="text-2xl font-bold text-slate-900">Top Hosts</h2>
            </div>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="w-64 shrink-0 rounded-3xl border border-slate-200 bg-white/70 backdrop-blur-md p-4 shadow-sm animate-pulse"
              >
                <div className="mb-3 h-10 w-10 rounded-full bg-slate-200" />
                <div className="mb-2 h-4 w-32 rounded bg-slate-200" />
                <div className="h-3 w-44 rounded bg-slate-100" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto w-full px-4 pt-16 pb-10">
        <div className="mx-auto max-w-6xl text-red-600">{error}</div>
      </section>
    );
  }

  if (displayedHosts.length === 0) {
    return (
      <section className="mx-auto w-full px-4 pt-16 pb-10">
        <div className="mx-auto max-w-6xl text-slate-600">
          No top hosts found.
        </div>
      </section>
    );
  }

  return (
    <section id="TopHosts" className="mx-auto w-full px-4 pt-16 pb-12">
      <div className="max-w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">
              Community
            </p>
            <h2 className="mt-1 text-3xl font-bold text-slate-900">
              Top Hosts
            </h2>
            <p className="mt-2 text-sm text-slate-500 max-w-md">
              Discover the most active and reliable hosts on the platform. Click
              on a profile to see more details.
            </p>
          </div>
        </div>

        {/* Cards scrollable */}
        <div className="relative mt-8">
          <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 px-1">
            {displayedHosts.map((h, index) => {
              const isTopHost = index < 3;

              return (
                <Link
                  key={h._id}
                  to={`/host/${h._id}`}
                  className="group relative flex w-64 shrink-0 snap-start flex-col rounded-3xl border border-slate-200 bg-white/70 backdrop-blur-md p-5 text-left shadow-sm ring-1 ring-black/[0.02] hover:shadow-lg hover:border-blue-400"
                >
                  {/* Badge */}
                  {isTopHost ? (
                    <span className="mb-3 inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-medium border text-blue-600">
                      ⭐ Top Host
                    </span>
                  ) : (
                    <span className="mb-3 inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-[11px] border border-gray-300 font-medium text-slate-600">
                      Host
                    </span>
                  )}

                  <div className="mb-4">
                    <CardHost
                      _id={h._id}
                      firstName={h.firstName}
                      email={h.email}
                    />
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-2 text-xs text-slate-400">
                    <span className="font-medium text-slate-500 group-hover:text-blue-400">
                      View Profile
                    </span>
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 text-[10px] transition group-hover:border-blue-300 group-hover:text-blue-400">
                      →
                    </span>
                  </div>

                  <div className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-blue-400/0 via-blue-400/0 to-blue-400/0 opacity-0 blur-2xl transition group-hover:opacity-30 group-hover:from-blue-400/10 group-hover:via-blue-400/5 group-hover:to-blue-400/0" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopHosts;

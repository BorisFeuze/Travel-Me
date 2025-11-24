import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MessageSquare } from "lucide-react";
import {
  ArrowLeft,
  MapPin,
  Globe2,
  CalendarDays,
  UserCircle2,
  NotebookText,
  Wrench,
  Mail,
  Phone,
  Lightbulb,
  GraduationCap,
} from "lucide-react";

import { getUsers, getUserDetails } from "@/data";
import { useAuth } from "@/context";

const DisplayHost = () => {
  const { id } = useParams<{ id: string }>();
  const [host, setHost] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<UserProfileFormData | null>(null);

  const { user } = useAuth();

  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      if (!id) {
        setError("No host ID provided.");
        setLoading(false);
        return;
      }
      try {
        // mock: fetch a bigger list and find by id
        const dataUsers = await getUsers();

        // console.log(dataUsers);

        const allHosts = dataUsers.users.filter((u: User) =>
          u.roles?.includes("host")
        );
        // console.log(allHosts);
        // const allHosts = await UsersAPI.getTopHosts(100);
        const found = allHosts.find((h: User) => h._id === id) ?? null;

        // console.log(found);
        if (!found) setError("Host not found.");
        setHost(found);
      } catch {
        setError("Failed to load host details.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  useEffect(() => {
    if (!id) {
      setError("Invalid user id.");
      setLoading(false);
      return;
    }
    (async () => {
      try {
        const data = await getUserDetails(id);

        if (!data) {
          return null;
        }

        const userInfo = data?.userProfiles[0];

        if (userInfo) {
          // console.log(userInfo);

          setInfo(userInfo);
        }
      } catch {
        setError("Error fetching userProfile of Host");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        Loading...
      </div>
    );
  if (error)
    return (
      <div className="flex justify-center items-center min-h-screen text-error">
        {error}
      </div>
    );
  if (!host)
    return (
      <div className="flex justify-center items-center min-h-screen">
        Host not found
      </div>
    );

  // // small helpers
  // const fullName = `${host.firstName ?? ""} ${host.lastName ?? ""}`.trim();
  // const address =
  //   host.addressLine ??
  //   `${host.city ?? ""}${host.city ? ", " : ""}${host.country ?? ""}`;

  return (
      <div className="
        rounded-3xl 
        bg-gradient-to-br from-white to-slate-50 
        shadow-md 
        border border-slate-200 
        p-6 md:p-8
        mt-20
        mb-4
        ml-4
        mr-4
      ">
        
        {/* Back button */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="
              inline-flex items-center gap-2 
              text-slate-600 hover:text-slate-900 
              px-4 py-2 rounded-full 
              bg-white border border-slate-200 
              shadow-sm 
              hover:shadow-md 
              transition-all
            "
          >
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 text-blue-400" />
            <span className="hidden sm:inline">Back</span>
          </button>
        </div>

        {/* HEADER */}
        <div className="flex flex-col xl:flex-row items-start gap-10">
          
          {/* Avatar */}
          <div className="flex-shrink-0 mx-auto xl:mx-0">
            <div className="
              size-40 md:size-52 
              rounded-full 
              border border-slate-200 
              bg-white
              shadow-md 
              ring-4 ring-slate-100 
              overflow-hidden 
              flex items-center justify-center
            ">
              {info?.pictureURL ? (
                <img
                  src={info.pictureURL as string}
                  alt={host?.firstName || 'Host avatar'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <UserCircle2 className="w-16 h-16 text-blue-300" />
              )}
            </div>
          </div>

          {/* NAME + INFO */}
          <div className="flex flex-col w-full gap-6">
            
            {/* Name */}
            <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
              <h1 className="text-3xl md:text-5xl font-bold text-slate-900 flex items-center gap-2">
                <UserCircle2 className="w-6 h-6 text-blue-400" />
                {[host.firstName, host.lastName].filter(Boolean).join(' ') || "Host"}
              </h1>

              {/* Gender Pills */}
              <div className="flex gap-2 flex-wrap">
                {(["male", "female", "others"] as const).map((g) => {
                  const active = info?.gender === g;
                  return (
                    <span
                      key={g}
                      className={`
                        inline-flex items-center gap-2 
                        px-4 py-1.5 text-sm capitalize rounded-full
                        border transition-all
                        ${active
                          ? "text-black border-blue-400 shadow-md"
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        }
                      `}
                    >
                      <UserCircle2
                        className={`
                          w-4 h-4
                          ${g === "female" 
                            ? "text-pink-500" 
                            : g === "others"
                              ? "text-indigo-500" 
                              : "text-blue-500"
                          }
                        `}
                      />
                      {g}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* GRID INFO */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              
              {/* Each card shared design */}
              {[
                {
                  icon: MapPin,
                  title: "Address",
                  value: info?.address || "—"
                },
                {
                  icon: Globe2,
                  title: "Languages",
                  value: info?.languages?.length
                    ? info.languages.join(", ")
                    : "english, german"
                },
                {
                  icon: GraduationCap,
                  title: "Education",
                  value: info?.educations || "—"
                },
                {
                  icon: CalendarDays,
                  title: "Age",
                  value: info?.age ?? "—"
                },
              ].map(({ icon: Icon, title, value }) => (
                <div
                  key={title}
                  className="
                    rounded-2xl 
                    bg-white 
                    border border-slate-200 
                    p-4 
                    flex items-start gap-3
                    shadow-sm hover:shadow-md
                    transition-all
                  "
                >
                  <Icon className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wide text-slate-500">
                      {title}
                    </p>
                    <p className="text-base text-slate-800">{value}</p>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* LEFT */}
          <div className="flex flex-col gap-6">

            {/* Description */}
            <section className="
              rounded-2xl bg-white border border-slate-200 
              p-5 shadow-sm hover:shadow-md transition-all
            ">
              <header className="flex items-center gap-2 mb-3">
                <NotebookText className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-semibold text-slate-900">
                  Description
                </h2>
              </header>

              <textarea
                readOnly
                placeholder="Host Description"
                className="
                  w-full min-h-36 
                  bg-slate-50 border border-slate-300 
                  rounded-xl p-3 
                  text-base text-slate-800
                "
                value={
                  info?.description ??
                  "Ciao, I have more than 20 years professional artist renovation holder in Italy."
                }
              />
            </section>

            {/* Required Skills */}
            <section className="
              rounded-2xl bg-white border border-slate-200 
              p-5 shadow-sm hover:shadow-md transition-all
            ">
              <header className="flex items-center gap-2 mb-3">
                <Wrench className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-semibold text-slate-900">
                  Required skills
                </h2>
              </header>

              {Array.isArray(info?.skills) && info.skills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {info.skills.map((s) => (
                    <span
                      key={s}
                      className="
                        px-3 py-2 rounded-full 
                        text-sm 
                        bg-slate-50 border border-slate-200 
                        text-slate-700
                      "
                    >
                      {s}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  No specific needs or skills required at the moment.
                </p>
              )}
            </section>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col gap-6">

            {/* Contact */}
            <section className="
              rounded-2xl bg-white border border-slate-200 
              p-5 shadow-sm hover:shadow-md transition-all
            ">
              <header className="flex items-center gap-2 mb-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-semibold text-slate-900">
                  Contact
                </h2>
              </header>

              <div className="space-y-2 text-base text-slate-600">
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-300" /> {host.email}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-blue-300" /> {host.phoneNumber}
                </p>
              </div>

              <div className="pt-5">
                <button
                  onClick={() => (user ? navigate(`/chat`) : navigate(`/login`))}
                  className="
                    w-full h-14 rounded-2xl 
                    bg-blue-500 text-white 
                    font-medium
                    shadow-md 
                    hover:bg-blue-600 
                    hover:shadow-lg 
                    transition-all 
                    flex items-center justify-center gap-2
                  "
                >
                  <MessageSquare className="w-5 h-5" />
                  {user ? "Contact" : "Login to contact"}
                </button>
              </div>
            </section>

            {/* Tip */}
            <div className="
              rounded-2xl 
              bg-slate-50 border border-slate-200 
              p-4 text-sm text-slate-600 
              flex items-center gap-2
            ">
              <Lightbulb className="w-4 h-4 text-blue-400" />
              Tip: Ask about tasks, accommodation, and working hours via chat.
            </div>

          </div>
        </div>
      </div>
    );
};
export default DisplayHost;

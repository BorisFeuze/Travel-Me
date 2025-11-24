import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAllJobOffers } from "@/data";

// 🧩 Icons
import type { LucideIcon } from "lucide-react";
import {
  Hammer,
  Building2,
  Utensils,
  Leaf,
  Sprout,
  Paintbrush,
  GraduationCap,
  Bed,
} from "lucide-react";

type SkillDef = { key: string; label: string; Icon: LucideIcon };

type JobOffers = {
  needs?: string[];
};

const SKILLS: SkillDef[] = [
  { key: "Renovation", label: "Renovation", Icon: Hammer },
  { key: "Building", label: "Building", Icon: Building2 },
  { key: "Cooking", label: "Cooking", Icon: Utensils },
  { key: "Gardening", label: "Gardening", Icon: Leaf },
  { key: "Farming", label: "Farming", Icon: Sprout },
  { key: "Painting", label: "Painting", Icon: Paintbrush },
  { key: "Teaching", label: "Teaching", Icon: GraduationCap },
  { key: "HostelWork", label: "Hostel Work", Icon: Bed },
];

const RequiredSkillsCompact = () => {
  const [offers, setOffers] = useState< JobOffers[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        const res = await getAllJobOffers();
        setOffers(Array.isArray(res?.jobOffers) ? res.jobOffers : []);
      } catch (e) {
        const message = e instanceof Error ? e.message : "Failed to load job offers.";
        setError(message);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  const getCount = (skillKey: string) =>
    offers.filter((job) => {
      const needs = Array.isArray(job.needs) ? job.needs : [];
      return needs.includes(skillKey);
    }).length;

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="h-24 bg-slate-100 rounded-3xl animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return <p className="text-sm text-red-600">{error}</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-20">
      {SKILLS.map(({ key, label, Icon }) => {
        const count = getCount(key);
        const percent = count === 0 ? 15 : Math.min(90, 20 + count * 8);

        return (
          <Link
            key={key}
            to={`/skills/${key}`}
            className="
              flex flex-col gap-4
              rounded-3xl
              border border-slate-200
              bg-white
              shadow-sm
              hover:shadow-lg
              transition-transform transition-shadow duration-300
              transform hover:-translate-y-1
              p-4
            "
          >
            {/* Icon + Title */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center shadow-md border border-blue-100">
                <Icon className="w-6 h-6 text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-semibold text-slate-900 truncate">
                  {label}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  {count} job{count === 1 ? "" : "s"} available
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-2">
              <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
                <span>Match level</span>
                <span className="font-bold">{percent}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-blue-400 rounded-full transition-all duration-500"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>

            {/* CTA row */}
            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700 hover:text-blue-400 transition">
                View {label} jobs →
              </span>
              <span className="text-xs font-semibold bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                {count || 0}
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default RequiredSkillsCompact;

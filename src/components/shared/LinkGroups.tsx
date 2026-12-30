import Link from "next/link";
import type { LinkGroup } from "@/lib/link-groups";

/** Plain text links in labelled groups (projects by city, guides by topic). The page supplies the heading. */
export function LinkGroups({ groups }: { groups: LinkGroup[] }) {
  return (
    <div className={`grid gap-x-10 gap-y-7 sm:grid-cols-2 ${groups.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {groups.map((g) => (
        <div key={g.label} className="border-t border-[rgba(7,26,40,0.12)] pt-3">
          <h3 className="text-sm font-semibold text-[#031C2B]">{g.label}</h3>
          <ul className="mt-1">
            {g.links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block py-1.5 text-sm leading-snug text-[#0773b0] hover:underline underline-offset-4"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

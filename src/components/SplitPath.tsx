import Link from "next/link";
import { residential } from "@/config/copy";
import { Icon, type IconName } from "./Icons";
import { StaggerItem } from "./Motion";
import { PhotoSlot } from "./ui";

/**
 * The architectural decision made visible: two audiences, two doors, above the
 * fold. A homeowner and a facilities manager never share a path from here.
 */

const paths: {
  href: string;
  icon: IconName;
  label: string;
  heading: string;
  body: string;
  photo: string;
  src: string;
  note: string;
}[] = [
  {
    href: "/residential",
    icon: "home",
    label: "For your home",
    heading: "Residential",
    body: residential.paragraphs[0],
    photo:
      "An empty room in a home, pale walls and oak floors, daylight from a window looking onto trees.",
    src: "/photography/split-residential.jpg",
    note: "Editorial interior. Natural light only, no people, warm grade.",
  },
  {
    href: "/commercial",
    icon: "building",
    label: "For your business",
    heading: "Commercial",
    body: "Routine janitorial, specialized cleaning and complete facility supply management for offices, retail, churches, fitness centers, apartment communities and more.",
    photo:
      "A reception desk in fluted walnut against a plaster wall, a linear pendant above it and a potted tree beside it.",
    src: "/photography/split-commercial.jpg",
    note: "Editorial architecture. No people, warm grade.",
  },
];

export function SplitPath() {
  return (
    <ul className="col-span-4 grid grid-cols-1 gap-px bg-warm-rule md:col-span-12 md:grid-cols-2">
      {paths.map((path) => (
        <StaggerItem as="li" key={path.href} className="bg-ground">
          <Link
            href={path.href}
            className="media-zoom group flex h-full flex-col bg-ground p-8 transition-colors duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-ground-deep md:p-12"
          >
            <div className="flex items-center gap-3">
              <Icon name={path.icon} className="h-5 w-5 text-accent-deep" />
              <span className="text-eyebrow font-medium uppercase text-warm-grey">
                {path.label}
              </span>
            </div>

            <h2 className="mt-7 font-display text-display-l">{path.heading}</h2>

            <p className="mt-5 max-w-[38ch] text-body text-warm-grey">{path.body}</p>

            <span className="mt-8 inline-flex items-center gap-2 text-small font-medium text-ink">
              <span className="link-underline group-hover:[background-size:100%_1px]">
                Learn more
              </span>
              <Icon
                name="arrow"
                className="h-4 w-4 text-accent-deep transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
              />
            </span>

            <PhotoSlot
              alt={path.photo}
              src={path.src}
              note={path.note}
              ratio="5/4"
              sizes="(max-width: 768px) 100vw, 44vw"
              className="mt-10 w-full"
            />
          </Link>
        </StaggerItem>
      ))}
    </ul>
  );
}

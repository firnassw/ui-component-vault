import { useMemo, useState } from "react";
import { ArrowUpRight, Briefcase, Camera, FolderGit2, Mail, MapPin } from "lucide-react";

type ProjectType = "One-pager" | "Website" | "Website + Features" | "Something else";
type Budget = "Under $500" | "$500–$1.5k" | "$1.5k–$3k" | "Over $3k" | "Not sure yet";

type PortfolioContactFormProps = {
  /** Public contact email shown in the info list and used as the mailto target. */
  email?: string;
  /** LinkedIn profile URL. */
  linkedinUrl?: string;
  /** GitHub profile URL. */
  githubUrl?: string;
  /** Instagram profile URL. */
  instagramUrl?: string;
  /** Location line shown in the info list. */
  location?: string;
};

const PROJECT_TYPES: ProjectType[] = ["One-pager", "Website", "Website + Features", "Something else"];
const BUDGETS: Budget[] = ["Under $500", "$500–$1.5k", "$1.5k–$3k", "Over $3k", "Not sure yet"];

const inputClass =
  "inline-block w-full min-w-0 rounded-md border-b-2 border-[#121212]/20 bg-transparent px-1 py-0.5 text-[inherit] font-medium text-[#121212] outline-none transition-colors placeholder:text-[#8D897E] focus:border-[#3A1FFF] sm:w-auto";

/**
 * Contact section with a sentence-builder inquiry form.
 * The form never stores data — it opens a pre-filled email draft in the
 * visitor's mail app via a mailto: link built from the sentence.
 */
export default function PortfolioContactForm({
  email = "firnaswahid@gmail.com",
  linkedinUrl = "https://www.linkedin.com/in/wahid-firnas",
  githubUrl = "https://github.com/firnassw",
  instagramUrl = "https://www.instagram.com/wahidfirnas",
  location = "Yogyakarta, Indonesia",
}: PortfolioContactFormProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [projectType, setProjectType] = useState<ProjectType>("Website");
  const [budget, setBudget] = useState<Budget>("Not sure yet");
  const [deadline, setDeadline] = useState("");
  const [replyEmail, setReplyEmail] = useState("");
  const [extra, setExtra] = useState("");

  const sentence = useMemo(() => {
    const who = name.trim() || "[your name]";
    const org = company.trim() || "[your company]";
    const when = deadline || "[your target date]";
    const contact = replyEmail.trim() || "[your email]";
    return `Hi, I'm ${who} from ${org}. I need ${projectType}, my budget is ${budget} and ideally ready by ${when}. You can reach me at ${contact}.`;
  }, [name, company, projectType, budget, deadline, replyEmail]);

  const mailto = useMemo(() => {
    const body = extra.trim() ? `${sentence}\n\nAnything else:\n${extra.trim()}` : sentence;
    return `mailto:${email}?subject=${encodeURIComponent(
      `Project inquiry — ${name.trim() || "New inquiry"}`,
    )}&body=${encodeURIComponent(body)}`;
  }, [email, sentence, extra, name]);

  const socials = [
    { label: "LinkedIn", href: linkedinUrl, Icon: Briefcase },
    { label: "GitHub", href: githubUrl, Icon: FolderGit2 },
    { label: "Instagram", href: instagramUrl, Icon: Camera },
  ];

  return (
    <section
      className="bg-[#F3F0E7] px-[clamp(16px,3vw,40px)] py-16 font-[Bricolage_Grotesque,system-ui,sans-serif] text-[#121212] sm:py-20"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left column — heading + contact info */}
        <div>
          <p className="font-[JetBrains_Mono,ui-monospace,monospace] text-xs font-medium tracking-[0.18em] text-[#55524B] uppercase">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-4 text-5xl leading-[0.95] font-bold tracking-tight sm:text-6xl lg:text-7xl"
          >
            Say <em className="font-medium italic">hello.</em>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#55524B] sm:text-lg">
            Have a project in mind, or just want to say hi? Fill in the
            sentence and it becomes a ready-to-send email.
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(18,18,18,0.14)] bg-[#E8E3D6]">
                <Mail className="h-4 w-4 text-[#121212]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-[JetBrains_Mono,ui-monospace,monospace] text-[11px] tracking-[0.18em] text-[#8D897E] uppercase">
                  Email
                </p>
                <a
                  href={`mailto:${email}`}
                  className="mt-1 block truncate text-base font-medium text-[#121212] underline decoration-[#3A1FFF] decoration-2 underline-offset-4 hover:text-[#3A1FFF]"
                >
                  {email}
                </a>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(18,18,18,0.14)] bg-[#E8E3D6]">
                <MapPin className="h-4 w-4 text-[#121212]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-[JetBrains_Mono,ui-monospace,monospace] text-[11px] tracking-[0.18em] text-[#8D897E] uppercase">
                  Location
                </p>
                <p className="mt-1 text-base font-medium">{location}</p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(18,18,18,0.14)] bg-[#E8E3D6]">
                <ArrowUpRight className="h-4 w-4 text-[#121212]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-[JetBrains_Mono,ui-monospace,monospace] text-[11px] tracking-[0.18em] text-[#8D897E] uppercase">
                  Social
                </p>
                <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
                  {socials.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-base font-medium text-[#121212] underline decoration-[#3A1FFF] decoration-2 underline-offset-4 hover:text-[#3A1FFF]"
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {label}
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#8D897E]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </li>
          </ul>
        </div>

        {/* Right column — sentence-builder form */}
        <div>
          <form
            className="rounded-2xl border border-[rgba(18,18,18,0.14)] bg-[#E8E3D6] p-6 sm:p-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <p className="text-lg leading-[1.9] text-[#55524B] sm:text-xl sm:leading-[2]">
              Hi, I&rsquo;m{" "}
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="your name"
                aria-label="Your name"
                className={inputClass}
              />{" "}
              from{" "}
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="your company"
                aria-label="Your company"
                className={inputClass}
              />
              . I need{" "}
              <select
                value={projectType}
                onChange={(e) => setProjectType(e.target.value as ProjectType)}
                aria-label="Project type"
                className={inputClass}
              >
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              , my budget is{" "}
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value as Budget)}
                aria-label="Budget"
                className={inputClass}
              >
                {BUDGETS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>{" "}
              and ideally ready by{" "}
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                aria-label="Target date"
                className={inputClass}
              />
              . You can reach me at{" "}
              <input
                type="email"
                value={replyEmail}
                onChange={(e) => setReplyEmail(e.target.value)}
                placeholder="your email"
                aria-label="Your email"
                className={inputClass}
              />
              .
            </p>

            <label
              htmlFor="contact-extra"
              className="mt-8 block font-[JetBrains_Mono,ui-monospace,monospace] text-[11px] tracking-[0.18em] text-[#8D897E] uppercase"
            >
              Anything else?
            </label>
            <textarea
              id="contact-extra"
              value={extra}
              onChange={(e) => setExtra(e.target.value)}
              rows={3}
              placeholder="Tell me a little more about the project…"
              className="mt-2 w-full resize-y rounded-lg border border-[rgba(18,18,18,0.14)] bg-[#F3F0E7] px-3 py-2.5 text-base leading-relaxed text-[#121212] outline-none placeholder:text-[#8D897E] focus:border-[#3A1FFF]"
            />

            <a
              href={mailto}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#121212] px-6 py-3.5 text-base font-semibold text-[#F3F0E7] transition-colors hover:bg-[#3A1FFF] sm:w-auto"
            >
              Send inquiry <span aria-hidden="true">→</span>
            </a>

            <p className="mt-4 text-sm leading-relaxed text-[#8D897E]">
              This form prepares a pre-filled email draft in your mail app — no
              data is stored on this server.
            </p>
          </form>

          <p className="mt-5 text-base leading-relaxed text-[#55524B]">
            Prefer email directly? Write to{" "}
            <a
              href={`mailto:${email}`}
              className="font-medium text-[#121212] underline decoration-[#FF5B2E] decoration-2 underline-offset-4 hover:text-[#C2390F]"
            >
              {email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

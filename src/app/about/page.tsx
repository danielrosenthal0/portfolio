import Image from "next/image";
import cannon from "../assets/cannon.jpg";
import AnimatedBackground from "../components/AnimatedBackground";

export default function About() {
  return (
    <div className="page-bg relative isolate min-h-screen text-white">
      <AnimatedBackground />

      <main className="max-w-5xl mx-auto px-6 py-64">
        <section className="flex flex-col-reverse md:flex-row items-center gap-10">
          <div className="w-full md:w-2/3 flex flex-col items-center md:items-start text-center md:text-left">
            <p className="text-sm uppercase tracking-wide text-[var(--tertiary-color)]/80 mb-2">about me</p>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              hi, i'm <span className="text-[var(--tertiary-color)]">daniel</span>.
              <span className="block text-lg font-normal mt-3 text-[var(--tertiary-color)]">software engineer and creative problem solver</span>
            </h1>
            <p className="mt-6 max-w-xl text-[var(--tertiary-color)]">
              I'm a full-stack software engineer based in NYC, passionate about building scalable web apps, interactive tools, and fun user experiences. I thrive in fast-paced environments and love collaborating with small teams to ship production-ready products.
            </p>
            <p className="mt-4 max-w-xl text-white/80">
              I studied engineering at Wake Forest University, with a focus on computer and electrical engineering, as well as minors in computer science and math. I have experience across the stack, am always interested in new technologies, and I really enjoy building reusable tools for my teams.
            </p>
            <p className="mt-4 max-w-xl text-white/80">
              Outside of work, I enjoy cycling, basketball, film photography, running, golf, and snowboarding. I'm a die-hard 76ers, Eagles, Arsenal, and Wake Forest athletics fan. A few of my favorite apps are Spotify, Strava, Depop, Grailed, and Libby, which encapsulates some of my favorite hobbies as well.
            </p>
            
          </div>
          <div className="w-full md:w-1/3 flex justify-center md:justify-end">
            <div className="relative w-44 h-44 md:w-64 md:h-64 rounded-[150px] overflow-hidden glass glass-strong">
              <Image
                src={cannon}
                alt="Daniel on a cannon"
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

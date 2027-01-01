import Image from "next/image";
import Footer from "@/components/Footer";
import ProjectStack from "@/components/ProjectStack";
import Silk from "@/components/Silk";
import ThemeToggle from "@/components/ThemeToggle";
import { type Logo, education, experience, links, skills } from "./data";

/* A company or university logo on its own tinted plate. */
function Plate({ org, logo }: { org: string; logo?: Logo }) {
  if (!logo) return <div className="plate" aria-hidden="true"><b>{org}</b></div>;
  const size = { width: logo.width, height: logo.height, alt: "", unoptimized: true };
  return (
    <div className={logo.onDark ? "plate deep" : "plate"} aria-hidden="true">
      <Image {...size} src={logo.src} className={logo.mono ? "mono" : logo.dark && "light-only"} />
      {logo.dark && <Image {...size} src={logo.dark} className="dark-only" />}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <header className="hero" id="top">
        <Silk />
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <ThemeToggle />
        </nav>
        <div className="portrait">
          <Image className="color" src="/images/portrait-color.webp" width={880} height={1100} preload alt="Sanath in dark sunglasses and a checked shirt" sizes="(max-width: 860px) 45vw, 25vw" />
          <Image className="mono" src="/images/portrait-mono.webp" width={880} height={1100} preload alt="" sizes="(max-width: 860px) 45vw, 25vw" />
        </div>
        <div className="intro">
          <h1>Sanath Bhimsen</h1>
          <p className="lead">Software engineer in cloud networking.</p>
          <div className="actions">
            <a className="button" href={links.resume} target="_blank" rel="noopener">View résumé</a>
            <a className="button ghost" href={links.github}>GitHub</a>
            <a className="button ghost" href={links.linkedin}>LinkedIn</a>
          </div>
        </div>
      </header>

      <main>
        <section id="about" className="tint">
          <div className="wrap about">
            <Image src="/images/sanath.webp" width={1000} height={1200} alt="Sanath smiling in a café, wearing glasses and a winter jacket" sizes="(max-width: 860px) 100vw, 460px" />
            <div>
              <h2>Hi, I’m Sanath</h2>
              <p className="story">
                I started on firewalls and VPNs at Sophos in Bengaluru, moved to Boston for my
                master’s in computer science, and now work on cloud networking at DigitalOcean.
              </p>
              <dl id="skills">
                {skills.map((s) => (
                  <div key={s.group}>
                    <dt>{s.group}</dt>
                    <dd>{s.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="experience" className="wrap history">
          <h2>Experience</h2>
          <ol className="jobs">
            {experience.map((e) => (
              <li key={e.org} className={e.points && "current"} style={{ "--brand": e.color } as React.CSSProperties}>
                <Plate org={e.org} logo={e.logo} />
                <div>
                  <h3><a href={e.href}>{e.org}</a>{e.note && <small> {e.note}</small>}</h3>
                  <p className="role">{e.role}</p>
                </div>
                <div>
                  {e.points ? <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul> : <p>{e.body}</p>}
                  <p className="tech">{e.tech}</p>
                </div>
                <span className="when">{e.when}</span>
              </li>
            ))}
          </ol>
          <h2 id="education">Education</h2>
          <ol className="schools">
            {education.map((e) => (
              <li key={e.org} style={{ "--brand": e.color } as React.CSSProperties}>
                <Plate org={e.org} logo={e.logo} />
                <h3><a href={e.href}>{e.org}</a></h3>
                <p className="role">{e.role}</p>
                <p className="tech">{e.place}</p>
                <span className="when">{e.when}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" className="wrap">
          <h2>Projects</h2>
          <ProjectStack />
        </section>
      </main>

      <Footer builtIn={new Date().getFullYear()} />
    </>
  );
}

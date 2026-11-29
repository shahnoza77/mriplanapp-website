import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup } from "@/components/motion/StaggerGroup";

export const metadata: Metadata = {
  ...pageMetadata("/about", "About the MRI Training Simulator", "Created by a practicing MRI technologist, MRI Plan helps students and technologists build MRI slice planning skills through repeatable practice outside clinical hours."),
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs path="/about" current="About" />
          <Reveal>
            <h1>Built by someone who plans MRI scans every day</h1>
            <p>MRI Plan is designed for MRI students and technologists who already understand MRI physics and cross-sectional anatomy. Its purpose is to develop slice planning skills through interactive practice. The app does not teach MRI physics, anatomy, or identify anatomical structures—it is focused solely on MRI planning techniques.</p>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container split-layout">
          <Reveal className="legal-content">
            <h2>Why MRI Plan exists</h2>
            <p>
              MRI Plan was created by an MRI technologist to give students and early-career MRI professionals an
              interactive way to practice slice planning outside of clinical hours.
            </p>
            <p>
              Planning is spatial and judgment-based. In a real scan room, mistakes cost time and can mean rescanning a
              patient. MRI Plan gives learners a place to repeat those decisions before they are responsible for getting
              them right in clinical practice.
            </p>
            <h2>Where things stand today</h2>
            <p>
              MRI Plan focuses first on brain, spine, and MSK planning modules. This website gives students, instructors,
              and MRI professionals a clear view of the product and its learning approach.
            </p>
          </Reveal>
          <StaggerGroup className="insight-list">
            <article>
              <h3>Realistic planning mechanics</h3>
              <p>Positioning, angling, coverage, and field of view are treated as practical decisions, not abstract quiz answers.</p>
            </article>
            <article>
              <h3>Immediate feedback</h3>
              <p>The product direction emphasizes specific guidance instead of a simple pass/fail result.</p>
            </article>
            <article>
              <h3>Strict separation from patient data</h3>
              <p>MRI Plan is a training simulator only. It is not designed or intended to collect patient information or PHI, and practice never requires it.</p>
            </article>
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const shapeSeedUrl = "https://ciaracade.com/shapeseed";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full">
      <div className="absolute inset-0 z-10 flex justify-center font-sans overflow-y-auto">
        <div className="text-grey text-left w-full max-w-2xl px-5 py-8 sm:px-8 mb-12">
          <h1 className="text-2xl font-bold text-black">
            {" "}
            Ciara Cade
          </h1>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm mb-4">
            <a
              href="mailto:cadeci@umich.edu"
              className="max-[420px]:w-full text-black hover:text-gray-300 transition-colors"
            >
              cadeci@umich.edu
            </a>
            <span className="max-[420px]:hidden text-gray-500">x</span>
            <a
              href="https://www.linkedin.com/in/ciaracade"
              className="text-black hover:text-gray-300 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin
            </a>
            <span className="text-gray-500">x</span>
            <a
              href="https://twitter.com/ciaraAcade"
              className="text-black hover:text-gray-300 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              X
            </a>
            <span className="text-gray-500">x</span>
            <a
              href="https://github.com/ciaracade"
              className="text-black hover:text-gray-300 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              github
            </a>
            <span className="text-gray-500">x</span>
            <a
              href="https://drive.google.com/drive/folders/1_uZ5HmZ6rVMpGX6fvH-nYQjnMBCxTbHi?usp=sharing"
              className="text-black hover:text-gray-300 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              resume
            </a>
          </div>
          <div className="text-sm mb-4">
            Hello, my name is Ciara. I&apos;m a software engineer at Bloomberg. I recently graduated from CS @ UMich and
            currently attend Georgia Institute of Technology for my Masters in Computer Science specializing in Machine Learning.
          </div>
          <p className="text-sm mb-4">
            I like building things with AI and learning about ML. I&apos;m also Content Creator in tech with 34k+ total following across LinkedIn,
            Instagram, Tiktok, and X. In the meantime, you can often find me practicing math, reading classics and autobiographies, and learning chess and poker.
          </p>
          <p className="text-sm mb-4">
            <span className="font-bold">Current Interests:</span> Math, Chess, Poker, Machine Learning, (auto)biographies of really interesting people
          </p>
          <p className="text-sm mb-4">
            Feel free to dm and say hey
          </p>
          <section id="projects" aria-labelledby="projects-heading" className="mb-8">
            <h2 id="projects-heading" className="text-lg font-bold mb-4">Projects</h2>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <div>
                <h3 id="shapeseed" className="text-base font-bold">
                  <a
                    href={shapeSeedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline-offset-4 hover:underline focus-visible:outline-offset-2"
                  >
                    ShapeSeed
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </h3>
                <p className="text-sm [&_a]:underline [&_a]:decoration-gray-300 [&_a]:underline-offset-2 [&_a:hover]:decoration-current [&_a]:focus-visible:outline-offset-2">
                  My search for a naturally generated Earth in Minecraft drew{" "}
                  <a
                    href="https://x.com/ciaraacade/status/2138146147063705860"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap"
                  >
                    1.7M views on X
                  </a>{" "}
                  and inspired me to build ShapeSeed.{" "}
                  <a href={shapeSeedUrl} target="_blank" rel="noopener noreferrer">
                    Draw a shape or upload an image to search 2.65 million Minecraft
                    islands. Get the world seed and coordinates for the closest match.
                  </a>
                </p>
              </div>
              <a
                href={shapeSeedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-md focus-visible:outline-offset-4 sm:w-60"
              >
                <Image
                  src="/projects/shapeseed.png"
                  alt="ShapeSeed matches a heart sketch to a heart-shaped Minecraft island."
                  width={1200}
                  height={630}
                  className="h-auto w-full rounded-md"
                />
              </a>
            </div>
          </section>
          <section className="mb-8">
            <h2 className="text-lg font-bold mb-4">Experience</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-baseline">
                  <div>
                    <h3 className="text-base font-bold">Software Engineer</h3>
                    <p className="text-sm italic">Bloomberg</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">August 2026- Present</p>
                    <p className="text-sm italic">New York, New York</p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-baseline">
                  <div>
                    <h3 className="text-base font-bold">
                      Software Engineer Intern
                    </h3>
                    <p className="text-sm italic">Mercury</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">January 2025 - May 2026</p>
                    <p className="text-sm italic">Remote</p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-baseline">
                  <div>
                    <h3 className="text-base font-bold">
                      Software Development Engineer Intern
                    </h3>
                    <p className="text-sm italic">Amazon</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">May 2025 - August 2025</p>
                    <p className="text-sm italic">Seattle, WA</p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-baseline">
                  <div>
                    <h3 className="text-base font-bold">
                      Computer Information Technology Consultant
                    </h3>
                    <p className="text-sm italic">
                      University of Michigan Biomedical Engineering Department
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">Nov 2023 – May 2025</p>
                    <p className="text-sm italic">Ann Arbor, MI</p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-baseline">
                  <div>
                    <h3 className="text-base font-bold">
                      Software Engineer Intern
                    </h3>
                    <p className="text-sm italic">Uber Technologies Inc.</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">May 2024 – Aug 2024</p>
                    <p className="text-sm italic">San Francisco, CA</p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-baseline">
                  <div>
                    <h3 className="text-base font-bold">
                      Software Engineer Intern
                    </h3>
                    <p className="text-sm italic">Capital One</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">June 2023 – August 2023</p>
                    <p className="text-sm italic">McLean, VA</p>
                  </div>
                </div>
              </div>
            </div>
          </section>{" "}
        </div>
      </div>
    </div>
  );
}

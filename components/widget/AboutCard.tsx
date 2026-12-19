"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Heading, BodyText } from "@/components/ui/typography";
import { ArrowUpRight, X } from "lucide-react";

// true di browser, false saat render di server (supaya portal aman di Next.js)
const useIsClient = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

export default function AboutCard() {
  const [open, setOpen] = useState(false);
  const isClient = useIsClient();

  // Tutup dengan Esc + kunci scroll halaman saat popup terbuka
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* ===== Kartu di halaman ===== */}
      <button
        className="box text-left group/card cursor-pointer relative overflow-hidden md:col-span-1 lg:col-span-1 xl:col-span-2 row-span-1 p-5 lg:p-10 rounded-4xl shadow-sm hover:shadow-xl transition-shadow duration-300"
        onClick={() => setOpen(true)}
      >
        <div className="flex items-start gap-4">
          <Image
            src="/fotoazmi2.webp"
            width={70}
            height={70}
            alt="Foto Miftahul 'Azmi"
            className="hidden md:block rounded-md select-none shrink-0"
            draggable="false"
          />
          <div className="flex-1 min-w-0">
            <Heading>Miftahul &apos;Azmi</Heading>
            <BodyText>Surabaya, Indonesia</BodyText>
          </div>
        </div>

        <div className="flex-1 mt-4 lg:mt-5 space-y-2 text-zinc-800">
          <BodyText>
            Hello, I'm 'Azmi, a Psychology student at Universitas Airlangga with a passion for crafting visually engaging content. My interests span design, photography, videography, editing, and coding.
          </BodyText>
        </div>
<span className="absolute bottom-4 right-4 flex size-10 shrink-0 items-center justify-center rounded-full bg-gray-400/40 text-zinc-800 shadow transition group-hover/card:bg-gray-400/60">
  <span className="relative block size-5 overflow-hidden">
    <ArrowUpRight
      strokeWidth={2.75}
      className="size-5 transition-transform duration-500 ease-in-out group-hover/card:-translate-y-5 group-hover/card:translate-x-5"
    />
    <ArrowUpRight
      strokeWidth={2.75}
      className="absolute inset-0 size-5 -translate-x-5 translate-y-5 transition-transform duration-500 ease-in-out group-hover/card:translate-x-0 group-hover/card:translate-y-0"
    />
  </span>
</span>
      </button>

      {/* ===== Popup ===== */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div
                key="about-dialog"
                className="fixed inset-0 z-9999 flex items-center justify-center p-4"
              >
                {/* Latar gelap */}
                <motion.div
                  className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setOpen(false)}
                />

                {/* Kotak popup */}
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label="About Me"
                  className="relative max-h-[85vh] w-full max-w-160 overflow-y-auto overscroll-contain rounded-4xl bg-white p-6 shadow-2xl sm:p-10"
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 16 }}
                  transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
                >
                  <button
                    onClick={() => setOpen(false)}
                    aria-label="Close"
                    className="absolute right-4 top-4 flex size-9 cursor-pointer items-center justify-center rounded-full bg-zinc-100 text-xl text-zinc-700 transition-colors hover:bg-zinc-200"
                  >
                    <X />
                  </button>

                  <div className="flex items-center gap-4 pr-10">
                    <Image
                      src="/fotoazmi2.webp"
                      width={96}
                      height={96}
                      alt="Foto Miftahul 'Azmi"
                      className="size-24 shrink-0 rounded-2xl object-cover"
                    />
                    <div className="min-w-0">
                      <Heading>Miftahul &apos;Azmi</Heading>
                      <BodyText>Graphic designer · Psychology student</BodyText>
                      <BodyText>Surabaya, Indonesia</BodyText>
                    </div>
                  </div>

                  <div className="mt-8 space-y-6 text-zinc-800">
                    <div>
                      <h3 className="mb-2 font-semibold">Who I Am?</h3>
                      <p>
                        Currently a Psychology student at Universitas Airlangga. I passionate at digital design, especially in graphic design.
                        I&apos;ve been exploring design since elementary school
                        and gained hands-on experience through various projects.
                      </p>
                      <br />
                      <p>
                        I also still learning and exploring other creative fields like photography, videography, 3D modeling, and coding to enhance my problem-solving skills and creativity.
                      </p>
                    </div>

                    <div>
                      <h3 className="mb-2 font-semibold">Creative tools I used</h3>
                      <div className="flex flex-wrap gap-2">
                        {["Photoshop", "Illustrator", "Figma", "Canva", "Lightroom",].map(
                          (tool) => (
                            <span
                              key={tool}
                              className="rounded-full bg-zinc-100 px-3 py-1 text-sm"
                            >
                              {tool}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="mb-2 font-semibold">Social Media</h3>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { name: "Instagram #1", url: "https://www.instagram.com/mftazmi/" },
                          { name: "Instagram #2", url: "https://www.instagram.com/aestatime/" },
                          { name: "GitHub", url: "https://github.com/Aestatime" },
                          { name: "Email", url: "mailto:miftahulazmi@gmail.com" }
                        ].map((social) => (
                          <a
                            key={social.name}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            {social.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
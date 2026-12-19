'use client';
import { SlidingNumber } from '@/components/motion-primitives/sliding-number';
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils"; // Fungsi helper tailwind-merge standar shadcn
import { useRef, useEffect, useState } from 'react';
import { Cursor } from '@/components/motion-primitives/cursor';
import Image from "next/image"
import { Heart, PhoneCall, Settings, User, Mail, Camera, Code, PlusIcon } from 'lucide-react';
import {MapPin} from "lucide-react";
import { profile } from "console";
import { AnimatedBackground } from '@/components/motion-primitives/animated-background';
import { image } from 'framer-motion/client';
import Map from '../components/widget/map';
import AboutCard from '../components/widget/AboutCard';
import Link from 'next/link';
import { Pixelify_Sans } from 'next/font/google'
import StackedBento from '../components/widget/StackedBento';
const MotionImage = motion.create(Image)
import { Heading, SubHeading2, SubHeading3, BodyText } from '@/components/ui/typography'
import PixelEyes from '@/components/widget/PixelEyes';
import Modal from "@/components/widget/modal";
import Footer from '@/components/widget/footer';

const pixelifySans = Pixelify_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-pixelify',
})

// COLOR NOTES
// BACKGROUND-COLOR: oklch(96.8% 0.007 247.896) (SLATE-100)
// BOX-COLOR: oklch(96.7% 0.001 286.375) (ZINC-100)
// FONT-COLOR: oklch(20% 0.02 261.625) (ZINC-900)
// SEC-FONT-COLOR: oklch(40% 0.01 267.5) (ZINC-800)
// LABEL-COLOR: oklch(27.8% 0.033 256.848) (GRAY-900), oklch(55.4% 0.046 257.417) (SLATE-500), oklch(44.6% 0.03 256.802) (GRAY-600)
// backdrop-blur-md

const DESIGN_CARDS = [
  { id: 1, image: "/racer.webp", xHover: -45, yHover: 20, rotateHover: -12, rotateRest: -5 },
  { id: 2, image: "/young.webp", xHover: 45, yHover: 15, rotateHover: 12, rotateRest: 5 },
  { id: 3, image: "/april.webp", xHover: 0, yHover: 40, rotateHover: 0, rotateRest: 0, isMain: true },
];

const PHOTO_CARDS = [
  { id: 1, image: "/sunset.webp", xHover: -40, yHover: 20, rotateHover: -10, rotateRest: -4 },
  { id: 2, image: "/adha.webp", xHover: 40, yHover: 15, rotateHover: 10, rotateRest: 4 },
  { id: 3, image: "/mansion.webp", xHover: 0, yHover: 40, rotateHover: 0, rotateRest: 0, isMain: true },
];

  const TABS = [
    {
      label: 'Me',
      icon: <User className='h-5 w-5' />,
      image: '/fotoazmi.webp'
    },
    {
      label: 'Place',
      icon: <Heart className="h-5 w-5" />,
      image: '/fotosd.webp'
    },
    {
      label: 'Jogja',
      icon: <MapPin className="h-5 w-5" />,
      image: '/tugujogja.webp'
    }
  ];

export default function Home() {
  const [time, setTime] = useState(new Date());

  const [activeTab, setActiveTab] = useState(TABS[0]);

  const [hours, setHours] = useState(new Date().getHours());
  const [minutes, setMinutes] = useState(new Date().getMinutes());
  const [seconds, setSeconds] = useState(new Date().getSeconds());

  useEffect(() => {
    const interval = setInterval(() => {
      setHours(new Date().getHours());
      setMinutes(new Date().getMinutes());
      setSeconds(new Date().getSeconds());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

    const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

    const [open, setOpen] = useState(false);

  return (
    <main>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.1.2/css/all.min.css"></link>
      <div className="py-15 px-6 sm:px-8 md:px-12 xl:px-45">
        {/* BENTO BOX */}
        <div className="grid items grid-cols-1 md:grid-cols-3 lg:grid-rows-2 xl:grid-cols-4 gap-5">
          {/* BENTO PERTAMA */}
          <AboutCard />
              {/* BATAS BENTO KE 2 */}
            <div className="rounded-4xl relative h-72 w-full md:h-full overflow-hidden col-span-1 shadow-sm hover:shadow-xl transition-shadow duration-300">
              <PixelEyes />
            </div>
            {/* BATAS BENTO KE 3 */}
            <div className="box relative w-full h-72 md:h-full overflow-hidden rounded-4xl items-center justify-center col-span-1 shadow-sm hover:shadow-xl transition-shadow duration-300">
              <Map></Map>
            </div>
{/* BATAS BENTO KE 4 */}
    <StackedBento
    title="Visual Gallery" 
    cards={PHOTO_CARDS} 
    href="/photo-gallery" 
    />
{/* BATAS BENTO KE 5 */}
    <StackedBento 
      title="Design Archive" 
      cards={DESIGN_CARDS} 
      href="/design-archive" 
    /> 
          </div>
          </div>
        </main>
      );
}
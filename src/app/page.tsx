"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Shield,
  Zap,
  Globe,
  Smartphone,
  ArrowRight,
  Star,
  Check,
  Lock,
  RefreshCcw,
  CreditCard as CreditCardIcon,
  BarChart3,
  Headphones,
  Clock,
  Cloud,
  Coins,
  Settings,
  Apple,
  Quote,
  Calendar,
  User as UserIcon,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  const trustedAvatars = [
    "https://i.pravatar.cc/150?u=glamour-trust-1",
    "https://i.pravatar.cc/150?u=glamour-trust-2",
    "https://i.pravatar.cc/150?u=glamour-trust-3",
    "https://i.pravatar.cc/150?u=glamour-trust-4",
  ];

  const features: Array<{
    icon: ComponentType<{ className?: string }>;
    title: string;
    description: string;
  }> = [
    {
      icon: Shield,
      title: "Bank-Grade Security",
      description:
        "Your assets are protected with military-grade encryption and multi-factor authentication.",
    },
    {
      icon: Zap,
      title: "Instant Transfers",
      description:
        "Send and receive money across the globe in seconds, not days. No hidden fees.",
    },
    {
      icon: Smartphone,
      title: "Smart Mobile App",
      description:
        "Manage everything from our intuitive mobile app with real-time notifications.",
    },
    {
      icon: CreditCardIcon,
      title: "Unlimited Cards",
      description:
        "Create virtual or physical cards for all your spending needs with custom limits.",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description:
        "Track your spending and savings with our powerful AI-driven insights.",
    },
    {
      icon: Headphones,
      title: "24/7 Priority Support",
      description:
        "Our dedicated team of experts is always available to help you with any issues.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Business Owner",
      content:
        "Glamour has completely changed how I manage my business finances. The instant transfers and smart analytics are game-changers.",
      avatar: "https://i.pravatar.cc/150?u=sarah",
    },
    {
      name: "Michael Chen",
      role: "Software Engineer",
      content:
        "The mobile app is incredibly intuitive. I love the clean design and the ability to set custom limits on my virtual cards.",
      avatar: "https://i.pravatar.cc/150?u=michael",
    },
    {
      name: "Emma Rodriguez",
      role: "Freelance Designer",
      content:
        "Security is my top priority, and Glamour delivers. The multi-factor authentication and real-time alerts give me peace of mind.",
      avatar: "https://i.pravatar.cc/150?u=emma",
    },
    {
      name: "David Smith",
      role: "E-commerce Expert",
      content:
        "The best banking experience I've ever had. Simple, fast, and secure. Highly recommended for any digital business.",
      avatar: "https://i.pravatar.cc/150?u=david",
    },
    {
      name: "Jessica Lee",
      role: "Project Manager",
      content:
        "Everything just works. The interface is beautiful and the support team is top-notch. I feel in control of my money.",
      avatar: "https://i.pravatar.cc/150?u=jessica",
    },
  ];

  const articles = [
    {
      title: "The Future of Digital Banking in 2024",
      date: "March 15, 2024",
      author: "Alex Johnson",
      category: "Banking",
      image:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
      excerpt:
        "Explore the upcoming trends that are set to redefine the digital banking landscape this year.",
    },
    {
      title: "How to Secure Your Financial Data Online",
      date: "March 12, 2024",
      author: "Sarah Jenkins",
      category: "Security",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
      excerpt:
        "Learn the best practices and latest technologies to keep your assets safe in the digital world.",
    },
    {
      title: "Smart Saving Tips for Modern Freelancers",
      date: "March 10, 2024",
      author: "Michael Chen",
      category: "Finance",
      image:
        "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=800&auto=format&fit=crop",
      excerpt:
        "Practical advice on managing your irregular income and building a robust savings plan.",
    },
  ];

  // Double the testimonials for infinite scroll
  const doubledTestimonials = [...testimonials, ...testimonials];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-28 pb-20 sm:pt-32 lg:pt-32 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"
            alt="Professional banking background"
            fill
            priority
            className="object-cover opacity-20 dark:opacity-30"
          />
          {/* Multi-layered overlays for depth and readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent dark:from-slate-950 dark:via-slate-950/95 dark:to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:via-transparent dark:to-slate-950 z-10" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold mb-6">
                <Star className="w-4 h-4" />
                <span>Next Generation Banking</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1] text-slate-900 dark:text-white">
                Banking That{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  Empowers
                </span>{" "}
                Your Future
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-lg leading-relaxed">
                Experience the elegance of smart banking. Manage, invest, and
                grow your wealth with Glamour&apos;s cutting-edge financial
                platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/register"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-blue-500/20 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                >
                  Open Account <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/about"
                  className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center"
                >
                  Learn More
                </Link>
              </div>
              <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6 text-sm text-slate-500 dark:text-slate-400">
                <div className="flex -space-x-2">
                  {trustedAvatars.map((src, idx) => (
                    <Image
                      key={src}
                      src={src}
                      alt={`Trusted user ${idx + 1}`}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 object-cover shadow-sm"
                    />
                  ))}
                </div>
                <p>Trusted by 10,000+ users worldwide</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-16 lg:mt-0 relative"
            >
              <div className="relative z-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="flex justify-between items-start mb-16">
                  <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                    <Globe className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-white/80 font-mono tracking-widest uppercase">
                    Platinum Card
                  </span>
                </div>
                <div className="space-y-6">
                  <div className="text-2xl text-white font-mono tracking-widest">
                    **** **** **** 8842
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-white/60 text-xs uppercase mb-1">
                        Card Holder
                      </div>
                      <div className="text-white font-semibold">
                        ALEX JOHNSON
                      </div>
                    </div>
                    <div className="text-white text-xl font-bold italic">
                      GLAMOUR
                    </div>
                  </div>
                </div>
              </div>
              {/* Background Glow */}
              <div className="absolute -inset-4 bg-blue-500/30 blur-3xl rounded-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Better Way Section */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
            {/* Left side: Overlapping Images */}
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative z-10 w-3/4 aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl"
              >
                <Image
                  src="https://images.unsplash.com/photo-1512353087810-25dfcd100962?q=80&w=800&auto=format&fit=crop"
                  alt="Modern banking"
                  fill
                  className="object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute -bottom-10 -right-4 z-20 w-3/5 aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border-8 border-white dark:border-slate-950"
              >
                <Image
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop"
                  alt="Digital payments"
                  fill
                  className="object-cover"
                />
              </motion.div>

              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-teal-500/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-14 -left-6 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />

              {/* Teal patterns */}
              <div className="absolute top-1/4 right-0 w-12 h-12 text-teal-500 opacity-20">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path
                    d="M30,30 Q50,10 70,30 T110,30"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="absolute bottom-0 left-0 w-16 h-16 text-teal-500 opacity-20 translate-y-1/2 -translate-x-1/2">
                <div className="grid grid-cols-4 gap-2">
                  {[...Array(16)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1.5 h-1.5 bg-current rounded-full"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right side: Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-20 lg:mt-0"
            >
              <span className="text-teal-500 font-semibold tracking-wide uppercase text-sm">
                Smart Banking
              </span>
              <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                The Better Way To Save & <br className="hidden lg:block" />
                Send Money Online
              </h2>
              <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                A Fully Digital Bank! Fund your account, save, and pay bills
                from anywhere in the world with Glamour Smart Banking.
              </p>

              <div className="mt-10 space-y-5">
                {[
                  "Cards that work all across the world.",
                  "Highest Returns on your investments.",
                  "No ATM fees. No minimum balance. No overdrafts.",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-50 dark:bg-teal-900/30 flex items-center justify-center">
                      <Check className="w-4 h-4 text-teal-500" />
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 font-medium">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <button className="bg-teal-500 hover:bg-teal-600 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-teal-500/20">
                  More About us
                </button>
              </div>

              {/* Zig-zag decoration */}
              <div className="mt-12 flex justify-end">
                <div className="w-16 h-16 text-teal-500 opacity-20">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path
                      d="M0,20 L20,0 L40,20 L60,0 L80,20 L100,0 M0,40 L20,20 L40,40 L60,20 L80,40 L100,20 M0,60 L20,40 L40,60 L60,40 L80,60 L100,40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-teal-500 font-semibold tracking-wide uppercase text-sm"
            >
              Our Core Features
            </motion.span>
            <h2 className="mt-4 text-3xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
              Designed for Modern Living
            </h2>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-400">
              We&apos;ve re-imagined every part of the banking experience to be
              faster, smarter, and more secure.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="bg-white dark:bg-slate-800 p-10 rounded-3xl shadow-sm hover:shadow-2xl transition-all border border-slate-100 dark:border-slate-700 flex flex-col items-center text-center group"
              >
                <div className="mb-8 bg-teal-50 dark:bg-teal-900/30 w-20 h-20 rounded-[2rem] flex items-center justify-center transition-all group-hover:bg-teal-500 group-hover:text-white group-hover:scale-110">
                  <feature.icon className="w-10 h-10 text-teal-500 transition-colors group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white transition-colors group-hover:text-teal-500">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Banking Security Section */}
      <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
            {/* Left side: Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-teal-500 font-semibold tracking-wide uppercase text-sm">
                Banking Security
              </span>
              <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                The Safest Way To Transact <br className="hidden lg:block" />
                Your Money Fast
              </h2>
              <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                With a Glamour Smart Banking account, you can expect a
                streamlined digital and mobile banking experience, with ease of
                access to your accounts, swift and secure transfers, withdrawals
                and bill.
              </p>

              <div className="mt-12 space-y-10">
                {/* Pay Online Securely */}
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-teal-50 dark:bg-teal-900/30 flex items-center justify-center shadow-sm">
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-inner">
                      <Lock className="w-6 h-6 text-teal-500" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      Pay Online Securely
                    </h3>
                    <p className="mt-2 text-slate-600 dark:text-slate-400 leading-relaxed">
                      With Glamour Smart Banking, you take charge of your
                      banking. No confusing charges, no paperwork and everything
                      happens on your phone.
                    </p>
                  </div>
                </div>

                {/* Convert Your Money In Seconds */}
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-teal-50 dark:bg-teal-900/30 flex items-center justify-center shadow-sm">
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-inner">
                      <RefreshCcw className="w-6 h-6 text-teal-500" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      Convert Your Money In Seconds
                    </h3>
                    <p className="mt-2 text-slate-600 dark:text-slate-400 leading-relaxed">
                      Say bye to needless charges and enjoy zero charges* on all
                      transactions to all banks.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right side: Overlapping tilted images */}
            <div className="relative mt-20 lg:mt-0">
              <motion.div
                initial={{ opacity: 0, x: 30, rotate: -5 }}
                whileInView={{ opacity: 1, x: 0, rotate: -10 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative z-20 w-4/5 ml-auto aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white dark:border-slate-900"
              >
                <Image
                  src="https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?q=80&w=800&auto=format&fit=crop"
                  alt="Young woman using mobile phone"
                  fill
                  className="object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30, rotate: 5 }}
                whileInView={{ opacity: 1, y: 0, rotate: 10 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute top-1/2 -left-4 z-10 w-3/5 aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white dark:border-slate-900 -translate-y-1/2"
              >
                <Image
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop"
                  alt="Woman showing credit card"
                  fill
                  className="object-cover"
                />
              </motion.div>

              {/* Decorative Teal patterns */}
              <div className="absolute top-0 right-0 w-24 h-24 text-teal-500 opacity-20 -translate-y-1/2 translate-x-1/2">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path
                    d="M10,50 Q30,10 50,50 T90,50"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="absolute bottom-10 right-1/4 w-16 h-16 text-teal-500 opacity-20">
                <div className="grid grid-cols-4 gap-2">
                  {[...Array(16)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1.5 h-1.5 bg-current rounded-full"
                    />
                  ))}
                </div>
              </div>

              {/* Teal Blob */}
              <div className="absolute -top-10 left-1/4 w-20 h-20 bg-teal-500/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Reputation Section */}
      <section className="py-24 bg-[#f0f9f9] dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
            {/* Left side: Staggered Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
              {/* Column 1 */}
              <div className="space-y-6 lg:space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700"
                >
                  <div className="w-12 h-12 mb-6 text-amber-500">
                    <Clock className="w-full h-full" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                    Deadline Reminders
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Take the pressure off saving with our automated savings
                    plan.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700"
                >
                  <div className="w-12 h-12 mb-6 text-blue-500">
                    <Coins className="w-full h-full" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                    Every Pounds Counts
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Get low-interest on your credit cards just in one click.
                    Terms and conditions apply.
                  </p>
                </motion.div>
              </div>

              {/* Column 2 */}
              <div className="space-y-6 lg:space-y-8 lg:mt-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700"
                >
                  <div className="w-12 h-12 mb-6 text-orange-400">
                    <Cloud className="w-full h-full" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                    Cloud Based
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Multibank Core Banking System, shared services (Ledger,
                    Payment, Ecosystem Integration)
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700"
                >
                  <div className="w-12 h-12 mb-6 text-yellow-500">
                    <Settings className="w-full h-full" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                    Trusted & Secure
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Interbank Clearing and settlement function for
                    SMBs(Technology, Settlement, Ecosystem Integration)
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Right side: Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-20 lg:mt-0"
            >
              <span className="text-teal-500 font-semibold tracking-wide uppercase text-sm">
                Our Services
              </span>
              <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                Providing Services For Last 25 Years With Reputation
              </h2>
              <div className="mt-8 space-y-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                <p>
                  We believe your bank should support your aspirations and help
                  you reach for much more.
                </p>
                <p>
                  That&apos;s why we built Glamour Smart Banking, to offer you
                  bespoke solutions to all your banking needs while providing
                  support for your lifestyle choices, business demands and
                  recreational ventures. Glamour offers you a 360 digital
                  banking experience that is simple, reliable and convenient.
                </p>
              </div>

              <div className="mt-12">
                <button className="bg-teal-500 hover:bg-teal-600 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-teal-500/20">
                  View All Services
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* All Things You Need Section */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
            {/* Left side: Overlapping App Screens */}
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, x: -30, rotate: 5 }}
                whileInView={{ opacity: 1, x: 0, rotate: 10 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative z-10 w-3/4 aspect-[9/19] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white dark:border-slate-900"
              >
                <Image
                  src="https://images.unsplash.com/photo-1612428978260-2b9c7df20150?q=80&w=800&auto=format&fit=crop"
                  alt="App screen 1"
                  fill
                  className="object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30, rotate: -5 }}
                whileInView={{ opacity: 1, y: 0, rotate: -10 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="absolute top-10 -left-4 z-20 w-3/5 aspect-[9/19] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white dark:border-slate-900"
              >
                <Image
                  src="https://images.unsplash.com/photo-1587547131189-e4119b34367b?q=80&w=800&auto=format&fit=crop"
                  alt="App screen 2"
                  fill
                  className="object-cover"
                />
              </motion.div>

              {/* Background Blob */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-3xl" />
              </div>
            </div>

            {/* Right side: Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-20 lg:mt-0"
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                You Can Find All Things You Need With Us
              </h2>
              <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                We Charge As Little As Possible. No Subscription Fee
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <button className="flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors">
                  <Apple className="w-6 h-6" />
                  <div>
                    <div className="text-xs">Download On</div>
                    <div className="text-lg font-bold">App Store</div>
                  </div>
                </button>
                <button className="flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-teal-500 text-white font-semibold hover:bg-teal-600 transition-colors">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M3 20.5156V3.48438C3 2.9125 3.44063 2.5 4.0125 2.5L14.3313 12L4.0125 21.5C3.44063 21.8406 3 21.4281 3 20.8562V20.5156Z" />
                    <path d="M15.3375 13.4344L20.375 16.1125C21.3125 16.6531 21.3125 17.9563 20.375 18.4969L18.1156 19.7281L15.3375 13.4344Z" />
                    <path d="M15.3375 10.5656L18.1156 4.27187L20.375 5.50312C21.3125 6.04375 21.3125 7.34687 20.375 7.8875L15.3375 10.5656Z" />
                    <path d="M4.0125 2.5L14.3313 12L4.0125 21.5C3.44063 21.8406 3 21.4281 3 20.8562V20.5156L4.0125 2.5Z" />
                  </svg>
                  <div>
                    <div className="text-xs">Download On</div>
                    <div className="text-lg font-bold">Google Play</div>
                  </div>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-teal-500 font-semibold tracking-wide uppercase text-sm"
            >
              Testimonials
            </motion.span>
            <h2 className="mt-4 text-3xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
              What Client Says About Us
            </h2>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-400">
              Don&apos;t just take our word for it. Here&apos;s what our
              community has to say about their experience with Glamour.
            </p>
          </div>

          <div className="relative overflow-hidden">
            {/* Gradient masks for seamless edges */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-50 dark:from-slate-900/50 to-transparent z-20 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-50 dark:from-slate-900/50 to-transparent z-20 pointer-events-none" />

            <motion.div
              animate={{
                x: ["0%", "-50%"],
              }}
              transition={{
                duration: 40,
                ease: "linear",
                repeat: Infinity,
              }}
              className="flex gap-8 lg:gap-12 w-fit px-8"
            >
              {doubledTestimonials.map((testimonial, idx) => (
                <div
                  key={idx}
                  className="w-[350px] lg:w-[450px] flex-shrink-0 bg-white dark:bg-slate-800 p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700 relative"
                >
                  <div className="absolute top-8 right-8 text-teal-500/10">
                    <Quote className="w-12 h-12 fill-current" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-teal-500/20">
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed italic">
                      &ldquo;{testimonial.content}&rdquo;
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
            {/* Left side: Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-teal-500 font-semibold tracking-wide uppercase text-sm">
                Get In Touch
              </span>
              <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                Let&apos;s Start a Conversation{" "}
                <br className="hidden lg:block" />
                With Our Experts
              </h2>
              <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                Have questions about our smart banking services? Our team is
                here to help you 24/7. Reach out to us through any of these
                channels.
              </p>

              <div className="mt-12 space-y-8">
                <div className="flex items-center space-x-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-teal-50 dark:bg-teal-900/30 flex items-center justify-center transition-all group-hover:bg-teal-500 group-hover:text-white">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold">
                      Call Us
                    </p>
                    <p className="text-xl font-bold text-slate-900 dark:text-white">
                      +1 (234) 567-890
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-teal-50 dark:bg-teal-900/30 flex items-center justify-center transition-all group-hover:bg-teal-500 group-hover:text-white">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold">
                      Email Us
                    </p>
                    <p className="text-xl font-bold text-slate-900 dark:text-white">
                      support@glamourbank.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-teal-50 dark:bg-teal-900/30 flex items-center justify-center transition-all group-hover:bg-teal-500 group-hover:text-white">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold">
                      Visit Us
                    </p>
                    <p className="text-xl font-bold text-slate-900 dark:text-white">
                      123 Banking St, Financial District, NY
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right side: Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-16 lg:mt-0"
            >
              <div className="bg-slate-50 dark:bg-slate-900 p-8 lg:p-12 rounded-[2.5rem] shadow-sm border border-slate-100 dark:border-slate-800">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                        Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-6 py-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all text-slate-900 dark:text-white placeholder:text-slate-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        className="w-full px-6 py-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all text-slate-900 dark:text-white placeholder:text-slate-400"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="How can we help?"
                      className="w-full px-6 py-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all text-slate-900 dark:text-white placeholder:text-slate-400"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                      Message
                    </label>
                    <textarea
                      placeholder="Write your message here..."
                      rows={4}
                      className="w-full px-6 py-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all text-slate-900 dark:text-white placeholder:text-slate-400 resize-none"
                    />
                  </div>
                  <button className="w-full bg-teal-500 hover:bg-teal-600 text-white py-5 rounded-xl font-bold text-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-teal-500/20">
                    Send Message
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Latest Articles Section */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-teal-500 font-semibold tracking-wide uppercase text-sm"
            >
              Blog & News
            </motion.span>
            <h2 className="mt-4 text-3xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
              Our Latest Articles
            </h2>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-400">
              Stay updated with the latest trends, tips, and news from the world
              of smart banking.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {articles.map((article, idx) => (
              <motion.article
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group bg-white dark:bg-slate-800 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700"
              >
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-6 left-6">
                    <span className="bg-teal-500 text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
                      {article.category}
                    </span>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-center space-x-6 mb-4 text-sm text-slate-500 dark:text-slate-400">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-teal-500" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <UserIcon className="w-4 h-4 text-teal-500" />
                      <span>{article.author}</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-teal-500 transition-colors leading-tight">
                    {article.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    {article.excerpt}
                  </p>

                  <Link
                    href="#"
                    className="inline-flex items-center space-x-2 text-teal-500 font-bold hover:space-x-4 transition-all"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

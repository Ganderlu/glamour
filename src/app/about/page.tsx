"use client";

import { motion } from "framer-motion";
import { Target, Users, Heart, Award, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function About() {
  const stats = [
    { label: "Active Users", value: "500K+" },
    { label: "Transactions", value: "$2B+" },
    { label: "Countries", value: "50+" },
    { label: "Support", value: "24/7" },
  ];

  const values = [
    {
      icon: <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
      title: "Our Mission",
      description:
        "To democratize high-end banking and provide everyone with the tools to master their financial future.",
    },
    {
      icon: <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
      title: "User-Centric",
      description:
        "We build for you. Every feature, every line of code is designed to solve real financial challenges.",
    },
    {
      icon: <Heart className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
      title: "Trust & Safety",
      description:
        "Your security is our top priority. We use the most advanced technology to keep your data safe.",
    },
    {
      icon: <Award className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
      title: "Innovation",
      description:
        "We are constantly pushing boundaries to bring you the latest in fintech and smart banking.",
    },
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl lg:text-6xl font-extrabold mb-6 text-slate-900 dark:text-white">
              Reimagining the{" "}
              <span className="text-blue-600 dark:text-blue-400">Future</span>{" "}
              of Money
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Glamour was born from a simple idea: that banking should be as
              elegant and smart as the people who use it.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 -mt-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg text-center border border-slate-100 dark:border-slate-700"
              >
                <div className="text-3xl lg:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-slate-900 dark:text-white">
                How it all started
              </h2>
              <div className="space-y-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                <p>
                  In 2022, a team of financial experts and technology
                  visionaries came together with a single goal: to fix the
                  broken banking system.
                </p>
                <p>
                  Traditional banks were too slow, too expensive, and too
                  complicated. We wanted to build something that was the exact
                  opposite.
                </p>
                <p>
                  Today, Glamour is more than just a bank. It&apos;s a movement
                  towards financial freedom and technological excellence.
                </p>
              </div>
              <div className="mt-10">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold hover:gap-4 transition-all"
                >
                  Join our team <ChevronRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-16 lg:mt-0"
            >
              <div className="aspect-square bg-gradient-to-tr from-blue-100 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-[3rem] relative overflow-hidden flex items-center justify-center p-12">
                {/* This would normally be an image, using a placeholder icon for now */}
                <Users className="w-32 h-32 text-blue-600/20 dark:text-blue-400/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-white/40 dark:from-slate-950/40 to-transparent" />
              </div>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <div key={idx} className="p-6">
                <div className="mb-6">{value.icon}</div>
                <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">
                  {value.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-8 text-slate-900 dark:text-white">
            We&apos;re always looking for talent
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
            Want to help us build the future of banking? Check out our open
            positions and join the Glamour family.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105">
            View Careers
          </button>
        </div>
      </section>
    </div>
  );
}

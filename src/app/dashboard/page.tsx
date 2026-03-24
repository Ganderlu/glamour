"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  CreditCard,
  Download,
  LayoutDashboard,
  ArrowLeftRight,
  Banknote,
  MoreHorizontal,
  Settings,
  User,
  Users,
  Plus,
  LogOut,
} from "lucide-react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/firebase/firebaseClient";

export default function Dashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<{
    firstName?: string;
    lastName?: string;
    email?: string;
    profilePhotoUrl?: string | null;
  } | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/login");
        return;
      }
      try {
        const baseProfile = {
          email: user.email || undefined,
          profilePhotoUrl: user.photoURL || null,
        };
        const snap = await getDoc(doc(db, "users", user.uid));
        if (snap.exists()) {
          const data = snap.data() as unknown as {
            firstName?: string;
            lastName?: string;
            email?: string;
            profilePhotoUrl?: string | null;
          };
          setProfile({
            ...baseProfile,
            ...data,
            profilePhotoUrl:
              data.profilePhotoUrl ?? baseProfile.profilePhotoUrl,
          });
        } else {
          setProfile(baseProfile);
        }
      } catch {
        setProfile({
          email: user.email || undefined,
          profilePhotoUrl: user.photoURL || null,
        });
      } finally {
        setLoading(false);
      }
    });
    return () => unsub();
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="h-10 w-64 bg-slate-100 dark:bg-slate-800 rounded-xl animate-pulse mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-32 bg-slate-100 dark:bg-slate-800 rounded-2xl animate-pulse"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="flex min-h-screen">
        <aside className="hidden md:flex w-64 flex-col bg-slate-900 text-white">
          <div className="px-6 py-5 flex items-center gap-3 border-b border-white/10">
            <div className="w-8 h-8 rounded-md bg-blue-600 flex items-center justify-center font-bold">
              G
            </div>
            <div className="font-semibold">GlamourBank</div>
          </div>

          <nav className="px-4 py-6 space-y-2 text-sm">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-blue-600/20 text-white"
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </Link>
            <Link
              href="#"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/80 hover:bg-white/5 hover:text-white transition-colors"
            >
              <ArrowLeftRight className="w-4 h-4" />
              Transactions
            </Link>
            <Link
              href="#"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/80 hover:bg-white/5 hover:text-white transition-colors"
            >
              <CreditCard className="w-4 h-4" />
              My Cards
            </Link>
            <Link
              href="#"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/80 hover:bg-white/5 hover:text-white transition-colors"
            >
              <CreditCard className="w-4 h-4" />
              Make Deposit
            </Link>
            <Link
              href="#"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/80 hover:bg-white/5 hover:text-white transition-colors"
            >
              <CreditCard className="w-4 h-4" />
              Make Withdrawal
            </Link>
            <Link
              href="#"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/80 hover:bg-white/5 hover:text-white transition-colors"
            >
              <CreditCard className="w-4 h-4" />
              Make Transfer
            </Link>
            <Link
              href="#"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/80 hover:bg-white/5 hover:text-white transition-colors"
            >
              <Users className="w-4 h-4" />
              Contacts
            </Link>
            <Link
              href="#"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/80 hover:bg-white/5 hover:text-white transition-colors"
            >
              <User className="w-4 h-4" />
              Profile
            </Link>
            <Link
              href="#"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/80 hover:bg-white/5 hover:text-white transition-colors"
            >
              <Settings className="w-4 h-4" />
              Settings
            </Link>
          </nav>

          <div className="mt-auto px-4 pb-6">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-sm font-semibold"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </aside>

        <main className="flex-1">
          <header className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
            <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
              <div className="text-slate-700 dark:text-slate-200 font-semibold">
                Overview
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-3 pl-2 border-l border-slate-200 dark:border-slate-800">
                  <div className="text-right leading-tight">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      {profile?.email || "user@email.com"}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Member
                    </div>
                  </div>
                  {profile?.profilePhotoUrl ? (
                    <Image
                      src={profile.profilePhotoUrl}
                      alt="Profile"
                      width={36}
                      height={36}
                      className="rounded-full object-cover border border-slate-200 dark:border-slate-700"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
                  )}
                </div>
              </div>
            </div>
          </header>

          <div className="px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                  <span>Dashboard</span>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="p-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white"
                  >
                    <div className="text-sm text-white/80">Total Balance</div>
                    <div className="mt-1 text-3xl font-bold">
                      $817,096,475,000.00
                    </div>
                    <div className="mt-4 flex items-center gap-10 text-sm">
                      <div>
                        <div className="text-white/70 text-xs uppercase tracking-wider">
                          Income
                        </div>
                        <div className="font-semibold">$0.00</div>
                      </div>
                      <div>
                        <div className="text-white/70 text-xs uppercase tracking-wider">
                          Expenses
                        </div>
                        <div className="font-semibold">$0.00</div>
                      </div>
                    </div>
                  </motion.div>

                  <div className="p-4 bg-white dark:bg-slate-900">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      <button className="h-14 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                        <Plus className="w-4 h-4 text-emerald-600" />
                        Deposit
                      </button>
                      <button className="h-14 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                        <Banknote className="w-4 h-4 text-rose-600" />
                        Withdraw
                      </button>
                      <button className="h-14 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                        <ArrowLeftRight className="w-4 h-4 text-blue-600" />
                        Transfer
                      </button>
                      <button className="h-14 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-indigo-600" />
                        More
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <div className="p-5 flex items-center justify-between">
                    <h2 className="font-bold text-slate-900 dark:text-white">
                      Recent Transactions
                    </h2>
                    <Link
                      href="#"
                      className="text-blue-600 font-semibold text-sm"
                    >
                      View All
                    </Link>
                  </div>
                  <div className="px-5 pb-6 overflow-x-auto">
                    <table className="min-w-full text-sm">
                      <thead>
                        <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800">
                          <th className="py-3 font-semibold">TRANSACTION</th>
                          <th className="py-3 font-semibold">DATE</th>
                          <th className="py-3 font-semibold">STATUS</th>
                          <th className="py-3 font-semibold text-right">
                            AMOUNT
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td
                            colSpan={4}
                            className="py-10 text-center text-slate-500 dark:text-slate-400"
                          >
                            No transactions found
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <button className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <Download className="w-5 h-5" />
                    Download Statement
                  </button>
                  <button className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors">
                    <Plus className="w-5 h-5" />
                    New Transfer
                  </button>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-bold text-slate-900 dark:text-white">
                      My Cards
                    </h2>
                    <Link
                      href="#"
                      className="text-blue-600 font-semibold text-sm"
                    >
                      Manage Cards
                    </Link>
                  </div>
                  <div className="rounded-2xl p-5 bg-gradient-to-r from-blue-900 to-indigo-900 text-white">
                    <div className="flex items-start justify-between">
                      <div className="font-bold">VISA</div>
                      <div className="w-8 h-6 rounded bg-yellow-400/80" />
                    </div>
                    <div className="mt-6 text-xs text-white/70">
                      Card Number
                    </div>
                    <div className="mt-1 font-mono tracking-widest">
                      4742 6594 9814 6314
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <div className="text-xs text-white/70">Card Holder</div>
                        <div className="font-semibold uppercase">
                          GLAMOUR USER
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-white/70">Expiry</div>
                        <div className="font-semibold">09/30</div>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-xs">
                      <div className="text-white/70">Card Status</div>
                      <div className="px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-200 font-semibold">
                        Active
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-bold text-slate-900 dark:text-white">
                      Activity Feed
                    </h2>
                    <Link
                      href="#"
                      className="text-blue-600 font-semibold text-sm"
                    >
                      View All
                    </Link>
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    No activity yet.
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5">
                  <h2 className="font-bold text-slate-900 dark:text-white mb-4">
                    Quick Transfer
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Recipient Email
                      </label>
                      <input
                        className="mt-2 w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                        placeholder="friend@domain.com"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        $
                      </label>
                      <input
                        className="mt-2 w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                        placeholder="0.00"
                      />
                    </div>
                    <button className="w-full px-4 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors">
                      Send Money
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 md:hidden">
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

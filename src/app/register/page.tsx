"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  User,
  Mail,
  Lock,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Globe,
  CreditCard,
  Phone,
  MapPin,
  Calendar,
  Camera,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { auth, db } from "@/firebase/firebaseClient";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

export default function Register() {
  const router = useRouter();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    address: "",
    stateRegion: "",
    city: "",
    zipCode: "",
    dob: "",
    mobileNumber: "",
    email: "",
    password: "",
    confirmPassword: "",
    accountType: "personal",
    currency: "USD",
    ssnPin: "",
    agreeTerms: false,
  });
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [profilePhotoPreviewUrl, setProfilePhotoPreviewUrl] = useState<
    string | null
  >(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadedProfileUrl, setUploadedProfileUrl] = useState<string | null>(
    null,
  );

  useEffect(() => {
    return () => {
      if (profilePhotoPreviewUrl) {
        URL.revokeObjectURL(profilePhotoPreviewUrl);
      }
    };
  }, [profilePhotoPreviewUrl]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setIsSubmitted(false);
    if (formData.password !== formData.confirmPassword) {
      setSubmitError("Passwords do not match.");
      return;
    }

    try {
      const cred = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password,
      );
      const uid = cred.user.uid;

      const file = fileInputRef.current?.files?.[0] || null;
      let profileUrl: string | null = null;
      if (file) {
        try {
          setUploadingPhoto(true);
          const fd = new FormData();
          fd.append("file", file);
          const res = await fetch("/api/upload-profile", {
            method: "POST",
            body: fd,
          });
          const data = await res.json();
          if (res.ok && data?.url) {
            profileUrl = data.url as string;
            setUploadedProfileUrl(profileUrl);
          }
        } finally {
          setUploadingPhoto(false);
        }
      }

      const displayName = `${formData.firstName} ${formData.lastName}`.trim();
      if (displayName || profileUrl) {
        await updateProfile(cred.user, {
          displayName: displayName || undefined,
          photoURL: profileUrl || undefined,
        });
      }

      await setDoc(doc(db, "users", uid), {
        uid,
        firstName: formData.firstName,
        middleName: formData.middleName,
        lastName: formData.lastName,
        email: formData.email,
        mobileNumber: formData.mobileNumber,
        address: formData.address,
        stateRegion: formData.stateRegion,
        city: formData.city,
        zipCode: formData.zipCode,
        dob: formData.dob,
        accountType: formData.accountType,
        currency: formData.currency,
        profilePhotoUrl: profileUrl,
        createdAt: serverTimestamp(),
      });
      setIsSubmitted(true);
      router.push("/dashboard");
    } catch {
      setSubmitError("Registration failed. Please try again.");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    const val =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setFormData((prev) => ({ ...prev, [name]: val }));
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
    setProfilePhotoPreviewUrl(file ? URL.createObjectURL(file) : null);
  };
  const handleReset = () => {
    setSubmitError(null);
    setFormData({
      firstName: "",
      middleName: "",
      lastName: "",
      address: "",
      stateRegion: "",
      city: "",
      zipCode: "",
      dob: "",
      mobileNumber: "",
      email: "",
      password: "",
      confirmPassword: "",
      accountType: "personal",
      currency: "USD",
      ssnPin: "",
      agreeTerms: false,
    });
    setProfilePhotoPreviewUrl(null);
    setUploadedProfileUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-teal-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden relative z-10 border border-slate-100 dark:border-slate-800">
        {/* Left Side: Info & Branding */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-blue-600 text-white relative overflow-hidden">
          <div className="relative z-10">
            <Link href="/" className="flex items-center space-x-2 mb-12">
              <div className="bg-white p-2 rounded-lg">
                <CreditCard className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-2xl font-bold">Glamour</span>
            </Link>

            <h2 className="text-4xl font-bold mb-6 leading-tight">
              Start Your Smart <br /> Banking Journey Today
            </h2>
            <p className="text-blue-100 text-lg mb-12 max-w-md">
              Join over 500,000+ users who trust Glamour for their financial
              freedom and security.
            </p>

            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold">Bank-Grade Security</h4>
                  <p className="text-blue-100 text-sm">
                    Your data is encrypted with 256-bit AES.
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold">Instant Setup</h4>
                  <p className="text-blue-100 text-sm">
                    Account verified in less than 5 minutes.
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold">Global Access</h4>
                  <p className="text-blue-100 text-sm">
                    Spend and transfer money worldwide.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-12 border-t border-white/10 relative z-10">
            <p className="text-sm text-blue-200">
              © 2024 Glamour Smart Banking. All rights reserved.
            </p>
          </div>

          {/* Abstract Shapes */}
          <div className="absolute top-[-20%] right-[-20%] w-[400px] h-[400px] bg-white/5 rounded-full blur-[80px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] bg-black/10 rounded-full blur-[60px]" />
        </div>

        {/* Right Side: Form */}
        <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-10">
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                    Create Account
                  </h1>
                  <p className="text-slate-500 dark:text-slate-400">
                    Already have an account?{" "}
                    <Link
                      href="/login"
                      className="text-blue-600 font-bold hover:underline"
                    >
                      Login
                    </Link>
                  </p>
                  {submitError && (
                    <div className="mt-4 rounded-xl border border-red-200 dark:border-red-900/40 bg-red-50 dark:bg-red-900/20 px-4 py-3 text-sm text-red-700 dark:text-red-200">
                      {submitError}
                    </div>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
                        Personal Details
                      </h3>
                      <div className="space-y-6">
                        <div className="flex items-start gap-4">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                fileInputRef.current?.click();
                              }
                            }}
                            className="w-20 h-20 rounded-full border-2 border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-slate-800 relative focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
                            aria-label="Upload profile photo"
                          >
                            <input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                            />
                            {profilePhotoPreviewUrl ? (
                              <Image
                                src={profilePhotoPreviewUrl}
                                alt="Profile preview"
                                width={80}
                                height={80}
                                className="w-full h-full object-cover"
                                unoptimized
                              />
                            ) : (
                              <Camera className="w-6 h-6 text-slate-400" />
                            )}
                          </button>
                          <div className="flex-1">
                            <div className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                              Profile Photo
                            </div>
                            <div className="text-sm text-slate-500 dark:text-slate-400">
                              Click the icon to choose an image.
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="relative">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 block">
                              First Name
                            </label>
                            <div className="relative group">
                              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <User className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                              </div>
                              <input
                                required
                                type="text"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                placeholder="John"
                                className="block w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-slate-400"
                              />
                            </div>
                          </div>
                          <div className="relative">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 block">
                              Middle Name
                            </label>
                            <input
                              type="text"
                              name="middleName"
                              value={formData.middleName}
                              onChange={handleChange}
                              placeholder="A."
                              className="block w-full px-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-slate-400"
                            />
                          </div>
                          <div className="relative">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 block">
                              Last Name
                            </label>
                            <input
                              required
                              type="text"
                              name="lastName"
                              value={formData.lastName}
                              onChange={handleChange}
                              placeholder="Doe"
                              className="block w-full px-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-slate-400"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="relative">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 block">
                              Address
                            </label>
                            <div className="relative group">
                              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <MapPin className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                              </div>
                              <input
                                required
                                type="text"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder="123 Banking St"
                                className="block w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-slate-400"
                              />
                            </div>
                          </div>
                          <div className="relative">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 block">
                              State / Region
                            </label>
                            <input
                              required
                              type="text"
                              name="stateRegion"
                              value={formData.stateRegion}
                              onChange={handleChange}
                              placeholder="NY"
                              className="block w-full px-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-slate-400"
                            />
                          </div>
                          <div className="relative">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 block">
                              City
                            </label>
                            <input
                              required
                              type="text"
                              name="city"
                              value={formData.city}
                              onChange={handleChange}
                              placeholder="New York"
                              className="block w-full px-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-slate-400"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="relative">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 block">
                              Zip Code
                            </label>
                            <input
                              required
                              type="text"
                              name="zipCode"
                              value={formData.zipCode}
                              onChange={handleChange}
                              placeholder="10001"
                              className="block w-full px-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-slate-400"
                            />
                          </div>
                          <div className="relative">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 block">
                              Date of Birth
                            </label>
                            <div className="relative group">
                              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Calendar className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                              </div>
                              <input
                                required
                                type="date"
                                name="dob"
                                value={formData.dob}
                                onChange={handleChange}
                                className="block w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                              />
                            </div>
                          </div>
                          <div className="relative">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 block">
                              Mobile Number
                            </label>
                            <div className="relative group">
                              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Phone className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                              </div>
                              <input
                                required
                                type="tel"
                                name="mobileNumber"
                                value={formData.mobileNumber}
                                onChange={handleChange}
                                placeholder="+1 234 567 890"
                                className="block w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-slate-400"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="relative">
                          <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 block">
                            Email Address
                          </label>
                          <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                              <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                            </div>
                            <input
                              required
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="john@example.com"
                              className="block w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-slate-400"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
                        Banking Details
                      </h3>
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 block">
                              Choose account type
                            </label>
                            <select
                              name="accountType"
                              value={formData.accountType}
                              onChange={handleChange}
                              className="block w-full px-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                            >
                              <option value="personal">Personal</option>
                              <option value="business">Business</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 block">
                              Choose account currency
                            </label>
                            <select
                              name="currency"
                              value={formData.currency}
                              onChange={handleChange}
                              className="block w-full px-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                            >
                              <option value="USD">USD</option>
                              <option value="EUR">EUR</option>
                              <option value="GBP">GBP</option>
                              <option value="NGN">NGN</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 block">
                              SSN PIN
                            </label>
                            <input
                              type="password"
                              name="ssnPin"
                              value={formData.ssnPin}
                              onChange={handleChange}
                              placeholder="••••"
                              className="block w-full px-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-slate-400"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="relative">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 block">
                              Password
                            </label>
                            <div className="relative group">
                              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                              </div>
                              <input
                                required
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="••••••••"
                                className="block w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-slate-400"
                              />
                            </div>
                          </div>
                          <div className="relative">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 block">
                              Confirm Password
                            </label>
                            <div className="relative group">
                              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                              </div>
                              <input
                                required
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="••••••••"
                                className="block w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all placeholder:text-slate-400"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      required
                      type="checkbox"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleChange}
                      className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-600 transition-all cursor-pointer"
                    />
                    <label className="text-sm text-slate-600 dark:text-slate-400">
                      I agree to the{" "}
                      <Link href="#" className="text-blue-600 hover:underline">
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link href="#" className="text-blue-600 hover:underline">
                        Privacy Policy
                      </Link>
                      .
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={uploadingPhoto}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white py-5 rounded-xl font-bold text-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:transform-none shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2"
                  >
                    Create Account <ArrowRight className="w-5 h-5" />
                  </button>
                  <div className="mt-4 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold transition-colors"
                    >
                      Reset
                    </button>
                    <Link href="/" className="text-blue-600 font-bold">
                      ← Back
                    </Link>
                  </div>
                </form>
                {uploadingPhoto && (
                  <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                    Uploading profile photo...
                  </p>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                {uploadedProfileUrl && (
                  <div className="mx-auto mb-8">
                    <Image
                      src={uploadedProfileUrl}
                      alt="Uploaded profile"
                      width={80}
                      height={80}
                      className="rounded-full object-cover mx-auto border-2 border-slate-200 dark:border-slate-700"
                    />
                  </div>
                )}
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                  Registration Successful!
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mb-10 max-w-sm mx-auto">
                  Welcome to Glamour, {formData.firstName || "Guest"}! Your
                  account has been created successfully. We&apos;ve sent a
                  verification email to your inbox.
                </p>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg"
                >
                  Go to Dashboard
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

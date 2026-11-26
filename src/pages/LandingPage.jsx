
import React from "react";
import { Navigate, Link } from "react-router-dom";
import Menubar from "../components/Menubar";
import Footer from "../components/Footer";

import {
  BarChart3,
  Smartphone,
  ShieldCheck,
  TrendingUp,
  PieChart,
  Wallet,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const LandingPage = () => {
  const isAuthenticated = !!localStorage.getItem("token");

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Menubar />

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-950 via-slate-950 to-slate-900" />

        <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />

        <div className="absolute -bottom-40 -left-32 -z-10 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-16">
          {/* Hero Content */}
          <div className="text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-semibold text-emerald-300 sm:text-sm">
              <Sparkles size={15} />
              Take control of your finances
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Manage Your Money,
              <span className="mt-2 block text-emerald-400">
                Smarter.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg lg:mx-0">
              Track your income, monitor expenses, and understand your
              spending habits — all in one place. Make better financial
              decisions with Money Manager.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-1 hover:bg-emerald-400"
              >
                Get Started Free
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Log In
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-3 text-xs text-slate-400 lg:justify-start sm:text-sm">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400" />
                Easy to use
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400" />
                Responsive design
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400" />
                Secure login
              </span>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-0 rounded-3xl bg-emerald-500/20 blur-3xl" />

            <div className="relative rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm font-medium text-slate-300">
                    Financial Overview
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    Your Money Dashboard
                  </h3>
                </div>

                <div className="rounded-xl bg-emerald-400/15 p-3 text-emerald-300">
                  <Wallet size={25} />
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                <p className="text-sm text-slate-400">
                  Total Balance
                </p>

                <p className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                  ₹85,450
                </p>

                <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-emerald-400">
                  <TrendingUp size={15} />
                  Stay on top of your finances
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                    <TrendingUp size={19} />
                  </div>

                  <p className="text-xs text-slate-400">Income</p>
                  <p className="mt-1 text-lg font-bold text-white">
                    ₹1,20,000
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-rose-400/15 text-rose-300">
                    <BarChart3 size={19} />
                  </div>

                  <p className="text-xs text-slate-400">Expenses</p>
                  <p className="mt-1 text-lg font-bold text-white">
                    ₹34,550
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="rounded-xl bg-violet-400/15 p-3 text-violet-300">
                  <PieChart size={21} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Financial Insights
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Understand your spending patterns.
                  </p>
                </div>
              </div>

              <p className="mt-4 text-center text-xs text-slate-500">
                Illustrative dashboard preview
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">
              Why Money Manager?
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
              Everything you need to manage your money
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
              Keep your finances organized with simple tools designed
              to help you make informed decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              icon={<BarChart3 size={27} />}
              title="Insightful Reports"
              text="Understand your spending habits with easy-to-read financial charts and transaction reports."
            />

            <InfoCard
              icon={<Smartphone size={27} />}
              title="Access Anywhere"
              text="Manage your finances through a responsive experience on mobile, tablet, and desktop."
            />

            <InfoCard
              icon={<ShieldCheck size={27} />}
              title="Secure & Private"
              text="Access your financial information through secure authentication."
            />
          </div>
        </div>
      </section>

      {/* Insights Section */}
      <section className="bg-slate-50 px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">
              Better Financial Habits
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
              Make every financial decision count
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
              Get a clearer picture of your financial activity and
              take meaningful steps towards your goals.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              icon={<TrendingUp size={27} />}
              title="Track Your Growth"
              text="Monitor your income and expenses over time to understand how your finances are changing."
            />

            <InfoCard
              icon={<PieChart size={27} />}
              title="Spending Breakdown"
              text="Explore category-wise spending and discover where your money goes."
            />

            <InfoCard
              icon={<Wallet size={27} />}
              title="Financial Control"
              text="Keep your income and expenses organized with a centralized financial overview."
            />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative isolate overflow-hidden bg-emerald-700 px-5 py-16 text-center text-white sm:px-8 sm:py-20">
        <div className="absolute -right-20 -top-32 -z-10 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />

        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Take Control of Your Finances Today
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-emerald-50 sm:text-base">
            Start organizing your income and expenses and build
            better financial habits with Money Manager.
          </p>

          <Link
            to="/signup"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-emerald-700 shadow-lg transition-all hover:-translate-y-1 hover:bg-emerald-50"
          >
            Start Free Now
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const InfoCard = ({ icon, title, text }) => (
  <div className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">
    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white">
      {icon}
    </div>

    <h3 className="text-lg font-bold text-slate-800">
      {title}
    </h3>

    <p className="mt-3 text-sm leading-7 text-slate-500">
      {text}
    </p>
  </div>
);

export default LandingPage;

// src/pages/LandingPage.jsx
import React from "react";
import Menubar from "../components/Menubar";
import Footer from "../components/Footer";
import { Navigate } from "react-router-dom";
import { BarChart, Smartphone, Shield, TrendingUp, PieChart, Wallet } from "lucide-react";

const LandingPage = () => {
  const isAuthenticated = !!localStorage.getItem("token");
  if (isAuthenticated) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Menu */}
      <Menubar />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16 sm:py-20 px-4 sm:px-6 text-center">
        <h1 className="text-3xl sm:text-5xl font-bold mb-4">
          Manage Your Money, Smarter
        </h1>
        <p className="text-base sm:text-lg max-w-2xl mx-auto mb-0">
          Track your income, expenses, and budgets — all in one place.
          Make informed financial decisions with Money Manager.
        </p>

        {/* Decorative icon row */}
        <div className="flex flex-wrap justify-center gap-6 mt-8 sm:mt-10">
          <BarChart size={40} className="text-white" />
          <PieChart size={40} className="text-white" />
          <TrendingUp size={40} className="text-white" />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12">
          Why Choose Money Manager?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <InfoCard
            icon={<BarChart size={36} />}
            title="Insightful Reports"
            text="Understand your spending habits with easy-to-read charts and reports."
          />
          <InfoCard
            icon={<Smartphone size={36} />}
            title="Access Anywhere"
            text="Fully responsive design lets you manage money on mobile, tablet, or desktop."
          />
          <InfoCard
            icon={<Shield size={36} />}
            title="Secure & Private"
            text="Your data is protected with encryption and secure authentication."
          />
        </div>
      </section>

      {/* Insights Section */}
      <section className="bg-gray-50 py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12">
            Get Powerful Financial Insights
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            <InfoCard
              icon={<TrendingUp size={36} />}
              title="Track Your Growth"
              text="Visualize your savings and investments over time to stay on track."
            />
            <InfoCard
              icon={<PieChart size={36} />}
              title="Spending Breakdown"
              text="See exactly where your money is going with detailed category views."
            />
            <InfoCard
              icon={<Wallet size={36} />}
              title="Budget Control"
              text="Set budgets and get alerts when you're close to your limits."
            />
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-purple-600 text-white py-10 sm:py-12 px-4 sm:px-6 text-center">
        <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
          Take Control of Your Finances Today
        </h2>
        <p className="mb-4 sm:mb-6 text-sm sm:text-base max-w-xl mx-auto">
          Join thousands of users who trust Money Manager to guide their financial journey.
        </p>
        <a
          href="/signup"
          className="bg-white text-purple-700 px-5 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-100 transition text-sm sm:text-base"
        >
          Start Free Now
        </a>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

const InfoCard = ({ icon, title, text }) => (
  <div className="bg-white shadow-md rounded-xl p-5 sm:p-6 text-center border">
    <div className="text-purple-600 mb-3 sm:mb-4 flex justify-center">{icon}</div>
    <h3 className="text-lg sm:text-xl font-semibold mb-2">{title}</h3>
    <p className="text-gray-600 text-sm sm:text-base">{text}</p>
  </div>
);

export default LandingPage;

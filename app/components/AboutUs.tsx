// components/AboutUs.tsx
import React from "react";
import { Battery, Thermometer, Gauge, Users, Package, Armchair, Wind, Settings, Fan, Bed } from "lucide-react";

const AboutUs: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-black text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1617788138017-80ad40651399?w=1600&q=80"
            alt="EV on road"
            className="h-full w-full object-cover opacity-40"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            About Us
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-200">
            Redefining electric mobility with innovation, performance, and comfort.
          </p>
        </div>
      </div>

      {/* POWER THAT MOVES WITH CONFIDENCE - Card Section */}
      <div className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              POWER THAT MOVES WITH CONFIDENCE
            </h2>
            <p className="mt-2 text-lg text-gray-500">Engineered for the long drive.</p>
          </div>

          {/* Single Card - Power Section */}
          <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
            <div className="p-8 md:p-10">
              {/* Icon Row */}
              <div className="mb-6 flex flex-wrap justify-center gap-4">
                <div className="rounded-full bg-blue-100 p-3">
                  <Battery className="h-6 w-6 text-blue-600" />
                </div>
                <div className="rounded-full bg-blue-100 p-3">
                  <Thermometer className="h-6 w-6 text-blue-600" />
                </div>
                <div className="rounded-full bg-blue-100 p-3">
                  <Gauge className="h-6 w-6 text-blue-600" />
                </div>
              </div>

              {/* Description Text - Exact from attachment */}
              <p className="text-center text-lg leading-relaxed text-gray-700">
                A <span className="font-semibold text-blue-600">52 kWh LFP battery</span>,
                intelligent thermal management, and energy recovery greater than{" "}
                <span className="font-semibold text-blue-600">30%</span> — so the range you
                see is the range you get.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100"></div>

      {/* COMFORT, CRAFTED FOR EVERY JOURNEY - Card Section */}
      <div className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              COMFORT, CRAFTED FOR EVERY JOURNEY
            </h2>
            <p className="mt-2 text-lg text-gray-500">
              Five seats. Up to 1,141 L of cargo.
            </p>
          </div>

          {/* Single Card - Comfort Section */}
          <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
            <div className="p-8 md:p-10">
              {/* Icon Row */}
              <div className="mb-6 flex flex-wrap justify-center gap-3">
                <div className="rounded-full bg-green-100 p-3">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <div className="rounded-full bg-green-100 p-3">
                  <Package className="h-6 w-6 text-green-600" />
                </div>
                <div className="rounded-full bg-green-100 p-3">
                  <Armchair className="h-6 w-6 text-green-600" />
                </div>
                <div className="rounded-full bg-green-100 p-3">
                  <Wind className="h-6 w-6 text-green-600" />
                </div>
                <div className="rounded-full bg-green-100 p-3">
                  <Settings className="h-6 w-6 text-green-600" />
                </div>
                <div className="rounded-full bg-green-100 p-3">
                  <Fan className="h-6 w-6 text-green-600" />
                </div>
                <div className="rounded-full bg-green-100 p-3">
                  <Bed className="h-6 w-6 text-green-600" />
                </div>
              </div>

              {/* Description Text - Exact from attachment */}
              <p className="text-center text-lg leading-relaxed text-gray-700">
                Leather seating, heated and ventilated front seats, 4-way electric driver
                seat, automatic A/C with rear air outlet, and a{" "}
                <span className="font-semibold text-green-600">Rest Mode sleeping aid</span>.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-black py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Experience the Future of Driving
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Schedule your test drive today and feel the difference.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <button className="rounded-lg bg-blue-600 px-8 py-3 font-semibold transition hover:bg-blue-700">
              Book Test Drive
            </button>
            <button className="rounded-lg border border-gray-600 px-8 py-3 font-semibold transition hover:bg-gray-800">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
import React from "react";
import { Link } from "react-router-dom";
import Conteinar from "../Conteinar";
import Button from "../Button";

const helpTopics = [
  {
    title: "Getting Started",
    desc: "Download the Lime app, create an account, scan the QR code on any vehicle, and end your ride in a designated parking zone.",
    actionLabel: "Download the App",
    actionPath: "/#download",
  },
  {
    title: "Vehicles & Safety",
    desc: "Learn how our Gen4 e-bikes and e-scooters work, helmet guidelines, speed zones, and local riding rules.",
    actionLabel: "Explore Vehicles",
    actionPath: "/#vehicles",
  },
  {
    title: "Billing & Passes",
    desc: "Check ride receipts, Lime Access discounts, Ride Passes, and payment methods directly inside the app.",
    actionLabel: "Why Lime",
    actionPath: "/#why-lime",
  },
];

const Help = () => {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-[#1a1a1a] pt-40 pb-24">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#00d64e] opacity-15 blur-3xl pointer-events-none" />
        <Conteinar className="relative z-10">
          <p className="text-[#00d64f] font-semibold text-sm tracking-widest uppercase mb-3">
            Help Center
          </p>
          <h1 className="text-white font-extrabold text-4xl sm:text-6xl leading-tight max-w-2xl">
            How can we <span className="text-[#00d64f]">help you ride?</span>
          </h1>
          <p className="mt-6 text-gray-300 text-lg max-w-xl leading-relaxed">
            Find quick answers on starting a trip, parking rules, vehicle safety,
            and managing your Lime account.
          </p>
          <div className="mt-8">
            <Link to="/#download">
              <Button btnText="Get the Lime App" />
            </Link>
          </div>
        </Conteinar>
      </section>

      <section className="py-20">
        <Conteinar>
          <div className="grid md:grid-cols-3 gap-8">
            {helpTopics.map((topic) => (
              <div
                key={topic.title}
                className="rounded-2xl border border-gray-200 p-8 flex flex-col justify-between"
              >
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    {topic.title}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {topic.desc}
                  </p>
                </div>
                <Link
                  to={topic.actionPath}
                  className="text-sm font-medium text-[#00B200] hover:underline"
                >
                  {topic.actionLabel} →
                </Link>
              </div>
            ))}
          </div>
        </Conteinar>
      </section>
    </div>
  );
};

export default Help;

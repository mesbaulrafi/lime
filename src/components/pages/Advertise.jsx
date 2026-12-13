import React from "react";
import { Link } from "react-router-dom";
import Conteinar from "../Conteinar";
import Button from "../Button";

const adFormats = [
  {
    title: "In-App Promotions",
    desc: "Reach riders right before and after every trip with geo-targeted banners, ride passes, and local partner offers.",
  },
  {
    title: "Vehicle Branding",
    desc: "Turn our Gen4 e-bikes and e-scooters into moving neighborhood touchpoints across 300+ cities worldwide.",
  },
  {
    title: "Neighborhood Campaigns",
    desc: "Drive foot traffic to nearby retail, events, and venues with custom map pins and destination rewards.",
  },
];

const Advertise = () => {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-[#1a1a1a] pt-40 pb-24">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#00d64e] opacity-15 blur-3xl pointer-events-none" />
        <Conteinar className="relative z-10">
          <p className="text-[#00d64f] font-semibold text-sm tracking-widest uppercase mb-3">
            Lime Media
          </p>
          <h1 className="text-white font-extrabold text-4xl sm:text-6xl leading-tight max-w-2xl">
            Connect with riders{" "}
            <span className="text-[#00d64f]">on the move.</span>
          </h1>
          <p className="mt-6 text-gray-300 text-lg max-w-xl leading-relaxed">
            Partner with Lime to reach millions of active urban riders through
            in-app placements, custom fleet wraps, and local destination campaigns.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/help">
              <Button btnText="Contact Partnerships" />
            </Link>
          </div>
        </Conteinar>
      </section>

      <section className="py-20">
        <Conteinar>
          <div className="text-center mb-14">
            <p className="text-[#00B200] text-sm font-semibold tracking-wide uppercase mb-2">
              Opportunities
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900">
              Advertising Solutions
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {adFormats.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-200 p-8 hover:border-[#00c851] transition-colors"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Conteinar>
      </section>
    </div>
  );
};

export default Advertise;

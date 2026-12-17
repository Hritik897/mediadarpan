import React from "react";
import { PageShell } from "@/components/PageShell";

const STATIONS = [
  { area: "Ratnapark", aqi: 123, status: "Unhealthy for Sensitive Groups", color: "#FF9933" },
  { area: "Bhaisepati", aqi: 118, status: "Unhealthy for Sensitive Groups", color: "#FF9933" },
  { area: "Shankhapark", aqi: 131, status: "Unhealthy for Sensitive Groups", color: "#FF9933" },
  { area: "Bhaktapur", aqi: 112, status: "Unhealthy for Sensitive Groups", color: "#FF9933" },
  { area: "Khumaltar", aqi: 109, status: "Unhealthy for Sensitive Groups", color: "#FF9933" },
  { area: "Pokhara", aqi: 68, status: "Moderate", color: "#eab308" },
];

export default function AirQualityPage() {
  return (
    <PageShell>
      <section className="kp-container pt-[24px] pb-[32px]">
        <h1 className="title--line__red">AIR QUALITY IN KATHMANDU</h1>

        <div className="border border-[#e9e9e9] bg-[#fafafa] p-6 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-sans text-[12px] font-bold uppercase text-[#767676]">
              Kathmandu Valley Average AQI
            </p>
            <div className="flex items-baseline gap-3 mt-1">
              <span className="font-sans text-[44px] font-extrabold text-[#FF9933] leading-none">
                123
              </span>
              <span className="font-serif text-[18px] font-bold text-[#111111]">
                Unhealthy for Sensitive Groups
              </span>
            </div>
            <p className="font-serif text-[14.5px] text-[#555555] mt-2 max-w-[620px]">
              Calm winter winds and morning temperature inversion have trapped PM2.5 particles inside the Kathmandu bowl. Sensitive individuals are advised to wear masks outdoors.
            </p>
          </div>
          <div className="bg-white border border-[#e5e5e5] px-4 py-3 font-sans text-[12.5px] text-[#444444]">
            <div>PM2.5: <strong>44.6 µg/m³</strong></div>
            <div>PM10: <strong>78.2 µg/m³</strong></div>
            <div>Updated: <strong>December 17, 2026</strong></div>
          </div>
        </div>

        <h2 className="title--line__red">MONITORING STATIONS</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {STATIONS.map((s) => (
            <div key={s.area} className="border border-[#e9e9e9] p-4 bg-white">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-[18px] text-black">
                  {s.area}
                </h3>
                <span
                  className="font-sans font-extrabold text-[20px]"
                  style={{ color: s.color }}
                >
                  {s.aqi}
                </span>
              </div>
              <p className="font-sans text-[12.5px] text-[#666666] mt-1">
                {s.status}
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

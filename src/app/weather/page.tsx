import React from "react";
import { PageShell } from "@/components/PageShell";
import { CloudSun, Wind, Droplets, Thermometer } from "lucide-react";

const CITIES = [
  { name: "Kathmandu", max: "19°C", min: "6°C", condition: "Hazy Sunshine", current: "15.12°C" },
  { name: "Pokhara", max: "21°C", min: "9°C", condition: "Partly Cloudy", current: "18.4°C" },
  { name: "Biratnagar", max: "24°C", min: "11°C", condition: "Morning Mist", current: "21.0°C" },
  { name: "Nepalgunj", max: "23°C", min: "10°C", condition: "Clear Sky", current: "20.2°C" },
  { name: "Birgunj", max: "24°C", min: "11°C", condition: "Foggy Morning", current: "20.8°C" },
  { name: "Dhangadhi", max: "22°C", min: "9°C", condition: "Fair", current: "19.5°C" },
];

export default function WeatherPage() {
  return (
    <PageShell>
      <section className="kp-container pt-[24px] pb-[32px]">
        <h1 className="title--line__red">NEPAL WEATHER</h1>

        <div className="border border-[#e9e9e9] bg-[#fafafa] p-6 mb-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="flex items-center gap-4">
            <CloudSun className="w-14 h-14 text-[#d97706]" />
            <div>
              <p className="font-sans text-[12px] uppercase text-[#767676] font-bold">
                Kathmandu Valley
              </p>
              <p className="font-serif text-[34px] font-bold text-black leading-none mt-1">
                15.12°C
              </p>
              <p className="font-serif text-[14px] text-[#555555] mt-1">
                Mostly Clear &amp; Hazy
              </p>
            </div>
          </div>

          <div className="space-y-2 font-sans text-[13.5px] text-[#333333]">
            <div className="flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-[#D42620]" />
              <span>High: 19°C / Low: 6.4°C</span>
            </div>
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-[#326CAC]" />
              <span>Humidity: 58%</span>
            </div>
            <div className="flex items-center gap-2">
              <Wind className="w-4 h-4 text-[#666666]" />
              <span>Wind: 7 km/h WNW</span>
            </div>
          </div>

          <div className="font-serif text-[14px] text-[#444444]">
            Meteorological Forecasting Division expects dry afternoon conditions across Bagmati and Gandaki provinces with morning mist across the Tarai plains.
          </div>
        </div>

        <h2 className="title--line__red">MAJOR CITIES FORECAST</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CITIES.map((city) => (
            <div key={city.name} className="border border-[#e9e9e9] p-4 bg-white">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-serif font-bold text-[18px] text-black">
                  {city.name}
                </h3>
                <span className="font-sans font-bold text-[16px] text-[#D42620]">
                  {city.current}
                </span>
              </div>
              <p className="font-serif text-[14px] text-[#555555]">{city.condition}</p>
              <p className="font-sans text-[12px] text-[#767676] mt-2">
                Max {city.max} • Min {city.min}
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

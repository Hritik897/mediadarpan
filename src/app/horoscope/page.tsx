import React from "react";
import { PageShell } from "@/components/PageShell";

const SIGNS = [
  { sign: "Aries", dates: "Mar 21 – Apr 19", text: "A focused morning helps resolve a lingering workplace discussion. Avoid rushed financial pledges in the afternoon." },
  { sign: "Taurus", dates: "Apr 20 – May 20", text: "Quiet persistence pays off on creative projects. Evening conversation with family brings welcome clarity." },
  { sign: "Gemini", dates: "May 21 – Jun 20", text: "New collaborations look promising if terms are written down early. Keep travel schedules flexible." },
  { sign: "Cancer", dates: "Jun 21 – Jul 22", text: "Prioritise rest and balanced routines today. An old friend reaches out with useful guidance." },
  { sign: "Leo", dates: "Jul 23 – Aug 22", text: "Leadership opportunities arrive unexpectedly; listen carefully before committing resources." },
  { sign: "Virgo", dates: "Aug 23 – Sep 22", text: "Attention to small details spares you a costly revision later this week." },
  { sign: "Libra", dates: "Sep 23 – Oct 22", text: "Diplomatic tact smooths over a tense group decision. Cultural outings lift your spirits." },
  { sign: "Scorpio", dates: "Oct 23 – Nov 21", text: "Trust steady research over hearsay. Financial planning favours long-term security." },
  { sign: "Sagittarius", dates: "Nov 22 – Dec 21", text: "Optimism draws supportive allies to your ideas. Double-check travel or meeting times." },
  { sign: "Capricorn", dates: "Dec 22 – Jan 19", text: "Methodical progress brings quiet satisfaction. Recognition comes from an unexpected quarter." },
  { sign: "Aquarius", dates: "Jan 20 – Feb 18", text: "Fresh perspectives spark innovative problem-solving at work. Stay grounded in practical timelines." },
  { sign: "Pisces", dates: "Feb 19 – Mar 20", text: "Empathy strengthens close bonds today. Set clear boundaries around your personal time." },
];

export default function HoroscopePage() {
  return (
    <PageShell>
      <section className="kp-container pt-[24px] pb-[32px]">
        <h1 className="title--line__red">DAILY HOROSCOPE</h1>
        <p className="font-serif text-[14.5px] text-[#666666] mb-6">
          Thursday, December 17, 2026
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SIGNS.map((s) => (
            <div key={s.sign} className="border border-[#e9e9e9] p-5 bg-white">
              <div className="flex items-baseline justify-between mb-2">
                <h2 className="font-serif font-bold text-[18px] text-black">
                  {s.sign}
                </h2>
                <span className="font-sans text-[11.5px] text-[#767676]">
                  {s.dates}
                </span>
              </div>
              <p className="kp-excerpt">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

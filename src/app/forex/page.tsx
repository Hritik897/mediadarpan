import React from "react";
import { PageShell } from "@/components/PageShell";

const RATES = [
  { currency: "US Dollar (USD)", unit: 1, buy: "136.45", sell: "137.05" },
  { currency: "Euro (EUR)", unit: 1, buy: "143.18", sell: "143.81" },
  { currency: "UK Pound Sterling (GBP)", unit: 1, buy: "172.90", sell: "173.66" },
  { currency: "Australian Dollar (AUD)", unit: 1, buy: "87.12", sell: "87.50" },
  { currency: "Japanese Yen (JPY)", unit: 10, buy: "8.88", sell: "8.92" },
  { currency: "Chinese Yuan (CNY)", unit: 1, buy: "18.75", sell: "18.83" },
  { currency: "UAE Dirham (AED)", unit: 1, buy: "37.15", sell: "37.31" },
  { currency: "Indian Rupee (INR)", unit: 100, buy: "160.00", sell: "160.15" },
];

export default function ForexPage() {
  return (
    <PageShell>
      <section className="kp-container pt-[24px] pb-[32px]">
        <h1 className="title--line__red">FOREIGN EXCHANGE RATES</h1>
        <p className="font-serif text-[14.5px] text-[#666666] mb-6">
          Nepal Rastra Bank reference rates for Thursday, December 17, 2026 (NPR)
        </p>

        <div className="border border-[#e9e9e9] overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f6f6f6] border-b border-[#e2e2e2] font-sans text-[12px] uppercase text-[#555555]">
                <th className="py-3 px-4">Currency</th>
                <th className="py-3 px-4">Unit</th>
                <th className="py-3 px-4">Buying (Rs)</th>
                <th className="py-3 px-4">Selling (Rs)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eeeeee] font-serif text-[14.5px]">
              {RATES.map((r) => (
                <tr key={r.currency} className="hover:bg-[#fafafa]">
                  <td className="py-3 px-4 font-semibold text-black">{r.currency}</td>
                  <td className="py-3 px-4 text-[#555555]">{r.unit}</td>
                  <td className="py-3 px-4 text-[#111111]">{r.buy}</td>
                  <td className="py-3 px-4 text-[#111111]">{r.sell}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PageShell>
  );
}

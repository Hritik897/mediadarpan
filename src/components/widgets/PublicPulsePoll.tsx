"use client";

import React, { useState } from "react";
import { PollData } from "@/types/news";

export function PublicPulsePoll({ poll }: { poll: PollData }) {
  const [selectedId, setSelectedId] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [votes, setVotes] = useState<Record<string, number>>(() =>
    Object.fromEntries(poll.options.map((o) => [o.id, o.votes]))
  );

  const totalVotes = Object.values(votes).reduce((acc, v) => acc + v, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId || submitted || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/polls/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pollId: poll.id, optionId: selectedId }),
      });
      const data = await res.json();
      if (res.ok && data?.poll?.options) {
        setVotes(
          Object.fromEntries(
            data.poll.options.map((o: { id: string; votes: number }) => [
              o.id,
              o.votes,
            ])
          )
        );
      } else {
        setVotes((prev) => ({
          ...prev,
          [selectedId]: (prev[selectedId] || 0) + 1,
        }));
      }
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h4 className="title--line__red">PUBLIC PULSE</h4>

      <div className="border border-[#e9e9e9] bg-white">
        <div className="aspect-video w-full overflow-hidden bg-[#efefef]">
          <img
            src={poll.image}
            alt="Public Pulse Poll"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-[16px]">
          <p className="font-sans text-[14.5px] font-bold leading-[1.4] text-[#111111] pb-[14px] border-b border-[#c9c9c9]">
            {poll.question}
          </p>

          {submitted ? (
            <div className="pt-[14px] space-y-3">
              {poll.options.map((opt) => {
                const count = votes[opt.id] || 0;
                const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                const isChosen = opt.id === selectedId;
                return (
                  <div key={opt.id}>
                    <div className="flex items-center justify-between text-[13px] font-sans mb-1">
                      <span
                        className={`${
                          isChosen ? "font-bold text-[#326CAC]" : "text-[#333333]"
                        }`}
                      >
                        {opt.label}
                      </span>
                      <span className="font-semibold text-[#111111]">{pct}%</span>
                    </div>
                    <div className="w-full h-[8px] bg-[#efefef] overflow-hidden">
                      <div
                        className="h-full transition-all duration-500"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: isChosen ? "#326CAC" : "#888888",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
              <div className="pt-2 flex items-center justify-between text-[12px] font-sans text-[#666666]">
                <span>{totalVotes.toLocaleString()} votes</span>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-[#326CAC] hover:underline"
                >
                  Change vote
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="pt-[14px]">
              <div className="space-y-[10px]">
                {poll.options.map((opt) => {
                  const isSelected = selectedId === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-center gap-2.5 px-3 py-[10px] border cursor-pointer font-sans text-[13.5px] transition-colors ${
                        isSelected
                          ? "border-[#326CAC] bg-[#326CAC]/15 text-[#111111]"
                          : "border-[#e9e9e9] bg-white text-[#222222] hover:border-[#326CAC] hover:bg-[#326CAC]/10"
                      }`}
                    >
                      <input
                        type="radio"
                        name={poll.id}
                        value={opt.id}
                        checked={isSelected}
                        onChange={() => setSelectedId(opt.id)}
                        className="w-3.5 h-3.5 accent-[#326CAC]"
                      />
                      <span>{opt.label}</span>
                    </label>
                  );
                })}
              </div>

              <button
                type="submit"
                disabled={!selectedId}
                className="w-full mt-[14px] py-[10px] bg-[#666666] hover:bg-black disabled:opacity-75 text-white font-serif text-[14px] transition-colors"
              >
                Submit
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

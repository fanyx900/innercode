"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const N8N_WEBHOOK_URL = "https://fanyxx900.app.n8n.cloud/webhook/mystic-report";

type StepId = 1 | 2 | 3 | 4;

type FormState = {
  name: string;
  birthDate: string;
  goal: string;
  goalPreset: string;
  goalCustom: string;
  dream: string;
  intensity: string;
  duration: string;
};

const steps: { id: StepId; title: string; subtitle: string }[] = [
  {
    id: 1,
    title: "Who are you?",
    subtitle: "Începem cu numele – așa te vom chema în raportul tău.",
  },
  {
    id: 2,
    title: "When did you arrive here?",
    subtitle: "Data nașterii ne ajută să-ți citim tiparele de destin.",
  },
  {
    id: 3,
    title: "What are you really seeking?",
    subtitle:
      "Alege obiectivul principal: bani, iubire, sens, claritate, vindecare…",
  },
  {
    id: 4,
    title: "Tell me about a dream or a situation.",
    subtitle:
      "Descrie un vis recurent sau o situație care te bântuie. Fii sincer.",
  },
];

export default function StartReadingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<StepId>(1);
  const [form, setForm] = useState<FormState>({
    name: "",
    birthDate: "",
    goal: "",
    goalPreset: "",
    goalCustom: "",
    dream: "",
    intensity: "",
    duration: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const stepIndex = steps.findIndex((s) => s.id === currentStep);
  const totalSteps = steps.length;

  function nextStep() {
    setError(null);

    // Validare simplă per pas
    if (currentStep === 1 && !form.name.trim()) {
      setError("Spune-mi cum te cheamă ca să putem continua.");
      return;
    }
    if (currentStep === 2 && !form.birthDate) {
      setError("Alege data nașterii tale.");
      return;
    }
    if (currentStep === 3 && !form.goal.trim()) {
      setError("Scrie pe scurt ce cauți sau ce vrei să înțelegi.");
      return;
    }
    if (currentStep === 4 && !form.dream.trim()) {
      setError("Descrie visul sau situația ta, chiar și în câteva fraze.");
      return;
    }

    if (currentStep < totalSteps) {
      setCurrentStep((prev) => (prev + 1) as StepId);
    } else {
      handleSubmit();
    }
  }

  function prevStep() {
    setError(null);
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as StepId);
    }
  }

  function handleChange(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event?: React.FormEvent) {
    event?.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const payload = {
      name: form.name,
      birthDate: form.birthDate,
      goal: form.goal,
      goalPreset: form.goalPreset,
      goalCustom: form.goalCustom,
      dream: form.dream,
      intensity: form.intensity,
      duration: form.duration,
    };

    try {
      await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
    } catch (e) {
      console.error(e);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
      router.push(
        `/preview?name=${encodeURIComponent(form.name)}&focus=${encodeURIComponent(form.goal)}`
      );
    }
  }

  const currentStepData = steps[stepIndex];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <div className="text-sm font-semibold text-slate-200">
          Mystic Insights
        </div>
        <button
          onClick={() => router.push("/dashboard")}
          className="text-xs text-slate-400 hover:text-slate-100 transition"
        >
          Back to dashboard
        </button>
      </header>

      <main className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-10">
        {/* Indicator progres */}
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.25em] text-purple-200">
            Inner Journey
          </p>
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>
              Step {stepIndex + 1} of {totalSteps}
            </span>
            <span>
              {Math.round(((stepIndex + 1) / totalSteps) * 100)}% complete
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 transition-all duration-300"
              style={{
                width: `${((stepIndex + 1) / totalSteps) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Card întrebări */}
        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur">
          <div className="space-y-2 mb-6">
            <h1 className="text-2xl md:text-3xl font-semibold text-white">
              {currentStepData.title}
            </h1>
            <p className="text-sm text-slate-300">
              {currentStepData.subtitle}
            </p>
          </div>

          {currentStep === 1 && (
            <div className="space-y-3">
              <label className="text-xs text-slate-300">Numele tău</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="ex: Andreea, Vlad..."
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-slate-300"
              />
              <p className="text-[11px] text-slate-500">
                Folosim numele doar pentru raport. Nu îl vom afișa public.
              </p>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-3">
              <label className="text-xs text-slate-300">Data nașterii</label>
              <input
                type="date"
                value={form.birthDate}
                onChange={(e) => handleChange("birthDate", e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-slate-300"
              />
              <p className="text-[11px] text-slate-500">
                Pentru MVP ne ajunge data. Mai târziu putem adăuga și ora /
                locul nașterii.
              </p>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-3">
              <label className="text-xs text-slate-300">
                Ce cauți sau ce vrei să înțelegi?
              </label>
              <textarea
                value={form.goal}
                onChange={(e) => handleChange("goal", e.target.value)}
                rows={3}
                placeholder="ex: De ce atrag același tip de relații? / Ce blocaj am în bani? / Cum să găsesc direcție?"
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-slate-300 resize-none"
              />
              <p className="text-[11px] text-slate-500">
                1–3 fraze sunt suficiente. Nu trebuie să fie perfect.
              </p>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-3">
              <label className="text-xs text-slate-300">
                Descrie un vis sau o situație recurentă.
              </label>
              <textarea
                value={form.dream}
                onChange={(e) => handleChange("dream", e.target.value)}
                rows={5}
                placeholder="Scrie liber, ca și cum ai povesti unui prieten apropiat..."
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-slate-300 resize-none"
              />
              <p className="text-[11px] text-slate-500">
                Aici intră “materialul brut” pe care îl va folosi AI-ul pentru
                interpretare.
              </p>
            </div>
          )}

          {error && (
            <p className="mt-4 text-xs text-red-300">{error}</p>
          )}

          {/* Butoane Next / Back */}
          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep === 1 || isSubmitting}
              className="text-xs text-slate-400 hover:text-slate-100 disabled:opacity-40 disabled:hover:text-slate-400 transition"
            >
              ← Back
            </button>

            <button
              type="button"
              onClick={nextStep}
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-60 transition"
            >
              {currentStep === totalSteps
                ? isSubmitting
                  ? "Preparing your reading..."
                  : "Generate Preview"
                : "Next step →"}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}


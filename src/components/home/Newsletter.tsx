"use client";

import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const subscribe = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Bad status");
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section className="py-20" aria-labelledby="nl-title">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-gradient-to-r from-green-600/15 to-green-500/10 dark:from-green-600/40 dark:to-green-500/20 p-8">
          <h2 id="nl-title" className="text-2xl md:text-3xl font-semibold text-black dark:text-white">
            Rejoignez la newsletter TerraMarket
          </h2>
          <p className="text-zinc-700 dark:text-zinc-200 mt-1">Actus, promotions et nouvelles récoltes.</p>
          <form onSubmit={subscribe} className="mt-6 flex flex-col md:flex-row gap-3 max-w-xl">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre email"
              aria-label="Adresse email"
              className="flex-1 rounded-full border border-black/10 dark:border-white/10 bg-white/60 dark:bg-zinc-900/50 px-4 py-3 outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/30 text-black dark:text-white"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-full bg-green-600 text-white hover:bg-green-600/90 font-medium px-6 py-3 disabled:opacity-70"
            >
              {status === "loading" ? "Inscription…" : "S’inscrire"}
            </button>
          </form>
          {status === "success" && (
            <div role="status" aria-live="polite" className="mt-3 text-green-300">
              Merci ! Vous êtes inscrit.
            </div>
          )}
          {status === "error" && (
            <div role="status" aria-live="polite" className="mt-3 text-red-300">
              Une erreur est survenue. Réessayez.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}



import { createFileRoute, Link } from "@tanstack/react-router";
import { Bitcoin, Check, ChevronLeft, ChevronRight, Headset } from "lucide-react";
import { useState } from "react";

import bankAsset from "@/assets/bank-building.png.asset.json";
import walletAsset from "@/assets/deposit-wallet.png.asset.json";
import wavesAsset from "@/assets/deposit-waves.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Deposit — Choose Deposit Method" },
      {
        name: "description",
        content: "Select how you want to deposit funds: cryptocurrency or bank transfer.",
      },
      { property: "og:title", content: "Deposit — Choose Deposit Method" },
      {
        property: "og:description",
        content: "Select how you want to deposit funds: cryptocurrency or bank transfer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DepositPage,
});

type Method = "crypto" | "banking";

const methods = [
  {
    id: "crypto",
    title: "Crypto",
    description: "Deposit via cryptocurrency",
    image: null,
  },
  {
    id: "banking",
    title: "Banking",
    description: "Deposit via bank transfer",
    image: bankAsset.url,
  },
] satisfies ReadonlyArray<{ id: Method; image: string | null } & Record<string, unknown>>;

const continueClass =
  "relative mt-6 flex h-14 w-full shrink-0 items-center justify-center gap-3 rounded-full bg-primary text-xl font-semibold text-primary-foreground";

function DepositPage() {
  const [selected, setSelected] = useState<Method>("crypto");

  return (
    <div className="bg-background">
      <main className="relative mx-auto flex h-dvh min-h-[560px] w-full max-w-md flex-col overflow-hidden bg-background px-5 pb-6 pt-4 text-foreground">
        <img
          src={wavesAsset.url}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full select-none"
        />

        <header className="relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
          <button
            type="button"
            aria-label="Back"
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-card"
          >
            <ChevronLeft className="size-6" strokeWidth={2.5} />
          </button>
          <h1 className="truncate text-center text-2xl font-semibold">Deposit</h1>
          <button
            type="button"
            aria-label="Support"
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-card"
          >
            <Headset className="size-6" />
          </button>
        </header>

        <img
          src={walletAsset.url}
          alt="Wallet with a coin and a deposit arrow"
          width={1230}
          height={1278}
          loading="eager"
          fetchPriority="high"
          className="relative mx-auto mt-3 min-h-0 w-full max-h-60 flex-1 object-contain"
        />

        <div className="relative mt-3 text-center">
          <h2 className="text-2xl font-semibold">Choose Deposit Method</h2>
          <p className="mt-1 text-base text-muted-foreground">
            Select how you want to deposit funds
          </p>
        </div>

        <div role="radiogroup" aria-label="Deposit method" className="relative mt-5 space-y-3">
          {methods.map(({ id, title, description, image }) => {
            const active = selected === id;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelected(id)}
                className={`grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-3xl border-2 bg-card px-5 py-4 text-left ${
                  active ? "border-primary" : "border-border"
                }`}
              >
                {image ? (
                  <img src={image} alt="" className="size-14 shrink-0 object-contain" />
                ) : (
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-bitcoin text-foreground">
                    <Bitcoin className="size-8" strokeWidth={2.5} />
                  </span>
                )}
                <span className="min-w-0">
                  <span className="block truncate text-xl font-semibold">{title}</span>
                  <span className="mt-1 block truncate text-sm text-muted-foreground">
                    {description}
                  </span>
                </span>
                {active ? (
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-5" strokeWidth={3.5} />
                  </span>
                ) : (
                  <span className="size-8 shrink-0 rounded-full border-2 border-muted-foreground" />
                )}
              </button>
            );
          })}
        </div>

        {selected === "crypto" ? (
          <Link to="/deposit/crypto" className={continueClass}>
            Continue
            <ChevronRight className="size-6" strokeWidth={3} />
          </Link>
        ) : (
          <button type="button" className={continueClass}>
            Continue
            <ChevronRight className="size-6" strokeWidth={3} />
          </button>
        )}
      </main>
    </div>
  );
}

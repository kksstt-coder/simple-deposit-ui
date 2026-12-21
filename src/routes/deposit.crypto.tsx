import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Box,
  Check,
  ChevronLeft,
  CircleAlert,
  Coins,
  Copy,
  Hash,
  Headset,
  Info,
  Send,
  ShieldCheck,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useState, type ReactNode } from "react";

import walletAsset from "@/assets/deposit-wallet.png.asset.json";
import wavesAsset from "@/assets/deposit-waves.png.asset.json";

const title = "Deposit Crypto — USDT";
const description = "Send USDT to your wallet address and submit your deposit order.";

export const Route = createFileRoute("/deposit/crypto")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CryptoDepositPage,
});

function TetherMark() {
  return (
    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-tether text-foreground">
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
        <path d="M5 4h14v4h-5v2.1c3.4.2 6 .9 6 1.9s-2.6 1.700-6 1.900V20h-4v-6.100c-3.400-.200-6-.900-6-1.900s2.600-1.700 6-1.900V8H5V4Zm5 7.300c-2.300.100-3.800.400-3.800.700s1.500.600 3.800.700v-1.400Zm4 0v1.400c2.300-.100 3.800-.400 3.800-.700s-1.500-.600-3.800-.700Z" />
      </svg>
    </span>
  );
}

function EthereumMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-7 shrink-0 text-ethereum" aria-hidden="true">
      <path d="M12 1 5 12.500l7 4 7-4L12 1Z" fill="currentColor" />
      <path d="m5 14 7 9 7-9-7 4-7-4Z" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

function BnbMark() {
  return (
    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-bank text-foreground">
      <Box className="size-4" strokeWidth={2.5} />
    </span>
  );
}

// Sample addresses: replace with the real wallet address for each network.
const networks = [
  { id: "TRC20", address: "TQ8f7h2K9vG4jzPqLmY6sD3kFh6eZ1mN2p", Mark: TetherMark },
  { id: "ERC20", address: "0x7aC4e19B52dF08a63E1c9D4b7F20A5e8C36d1B94", Mark: EthereumMark },
  { id: "BEP20", address: "0x3E9b61F4a8D27c05B1e6A93f4C8d02E7b5A1f6D8", Mark: BnbMark },
] as const;

type NetworkId = (typeof networks)[number]["id"];

function Step({
  number,
  heading,
  hint,
  children,
}: {
  number: number;
  heading: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-3xl border-2 border-border bg-card p-3">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-base font-bold text-primary-foreground">
          {number}
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-semibold leading-tight">{heading}</h3>
          {hint ? <p className="truncate text-xs text-muted-foreground">{hint}</p> : null}
        </div>
      </div>
      <div className="mt-2">{children}</div>
    </section>
  );
}

function CryptoDepositPage() {
  const [networkId, setNetworkId] = useState<NetworkId>("TRC20");
  const [amount, setAmount] = useState("");
  const [txId, setTxId] = useState("");
  const address = networks.find((n) => n.id === networkId)?.address ?? "";

  return (
    <div className="bg-background">
      <main className="relative mx-auto flex h-dvh min-h-[610px] w-full max-w-md flex-col overflow-hidden bg-background px-4 pb-3 pt-3 text-foreground">
        <img
          src={wavesAsset.url}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full select-none"
        />
        <header className="relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
          <Link
            to="/"
            aria-label="Back"
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-card"
          >
            <ChevronLeft className="size-6" strokeWidth={2.5} />
          </Link>
          <h1 className="truncate text-center text-2xl font-semibold">Deposit</h1>
          <button
            type="button"
            aria-label="Support"
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-card"
          >
            <Headset className="size-6" />
          </button>
        </header>

        <div className="relative mt-1 grid min-h-0 flex-1 grid-cols-[2fr_3fr] items-center gap-3">
          <img
            src={walletAsset.url}
            alt="Wallet with a coin and a deposit arrow"
            width={1230}
            height={1278}
            loading="eager"
            fetchPriority="high"
            className="h-full max-h-36 min-h-0 w-full object-contain"
          />
          <div className="min-w-0">
            <h2 className="text-2xl font-bold leading-tight">
              Deposit <span className="text-primary">Crypto</span>
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Send USDT to your wallet address below and submit your deposit order.
            </p>
          </div>
        </div>

        <form className="relative mt-1 shrink-0 space-y-2" onSubmit={(event) => event.preventDefault()}>
          <Step
            number={1}
            heading="Select Network"
            hint="Choose the USDT network you want to use."
          >
            <div role="radiogroup" aria-label="Network" className="grid grid-cols-3 gap-2">
              {networks.map(({ id, Mark }) => {
                const active = id === networkId;
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setNetworkId(id)}
                    className={`relative flex h-11 items-center justify-center gap-1.5 rounded-2xl border-2 bg-background text-sm font-medium ${
                      active ? "border-primary" : "border-border"
                    }`}
                  >
                    <Mark />
                    {id}
                    {active ? (
                      <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-3.5" strokeWidth={3.5} />
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </Step>

          <Step number={2} heading="Deposit Address" hint="Send USDT to the address below.">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
              <div className="shrink-0 rounded-2xl border-2 border-primary bg-qr p-2">
                <QRCodeSVG value={address} size={80} role="img" aria-label="Deposit address QR code" />
              </div>
              <div className="min-w-0 space-y-2">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-2xl border-2 border-border bg-background px-3 py-2">
                  <span data-testid="deposit-address" className="min-w-0 break-all text-xs">
                    {address}
                  </span>
                  <button
                    type="button"
                    aria-label="Copy address"
                    onClick={() => void navigator.clipboard.writeText(address)}
                    className="shrink-0 text-primary"
                  >
                    <Copy className="size-5" />
                  </button>
                </div>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-2">
                  <CircleAlert className="size-5 shrink-0 text-primary" />
                  <p className="min-w-0 text-xs text-muted-foreground">
                    Only send USDT to this address. Ensure you select the correct network (TRC20,
                    ERC20 or BEP20).
                  </p>
                </div>
              </div>
            </div>
          </Step>

          <Step number={3} heading="Enter Deposit Details">
            <div className="space-y-2">
              <label className="grid grid-cols-[auto_auto_minmax(0,1fr)] items-center gap-2 rounded-2xl border-2 border-border bg-background px-3 py-2">
                <Coins className="size-5 shrink-0 text-primary" />
                <span className="text-sm font-medium">Amount (USDT)</span>
                <input
                  inputMode="decimal"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="Enter amount"
                  className="min-w-0 bg-transparent text-right text-xs outline-hidden placeholder:text-muted-foreground"
                />
              </label>
              <label className="grid grid-cols-[auto_auto_minmax(0,1fr)_auto] items-center gap-2 rounded-2xl border-2 border-border bg-background px-3 py-2">
                <Hash className="size-5 shrink-0 text-primary" />
                <span className="text-sm font-medium">Transaction ID (TxID)</span>
                <input
                  value={txId}
                  onChange={(event) => setTxId(event.target.value)}
                  placeholder="Enter transaction hash"
                  className="min-w-0 bg-transparent text-right text-xs outline-hidden placeholder:text-muted-foreground"
                />
                <Info className="size-5 shrink-0 text-muted-foreground" />
              </label>
            </div>
          </Step>

          <button
            type="submit"
            className="flex h-12 w-full items-center justify-center gap-3 rounded-full bg-primary text-lg font-semibold text-primary-foreground"
          >
            <Send className="size-6" />
            Submit Order
          </button>
        </form>

        <p className="relative mt-2 flex shrink-0 items-center justify-center gap-2 text-center text-xs text-muted-foreground">
          <ShieldCheck className="size-4 shrink-0 text-primary" />
          Your deposit will be manually confirmed by our team.
        </p>
      </main>
    </div>
  );
}

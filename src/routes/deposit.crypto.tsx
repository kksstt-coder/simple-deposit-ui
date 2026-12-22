import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Box,
  Check,
  ChevronLeft,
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

import bgUrl from "@/assets/deposit-bg.png";
import walletUrl from "@/assets/deposit-wallet.png";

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
    <span className="flex size-[20px] shrink-0 items-center justify-center rounded-full bg-tether text-foreground">
      <svg viewBox="0 0 24 24" className="size-[12px]" fill="currentColor" aria-hidden="true">
        <path d="M5 4h14v4h-5v2.1c3.4.2 6 .9 6 1.9s-2.6 1.700-6 1.900V20h-4v-6.100c-3.400-.200-6-.900-6-1.900s2.600-1.700 6-1.900V8H5V4Zm5 7.300c-2.300.100-3.800.400-3.800.700s1.500.600 3.800.700v-1.400Zm4 0v1.400c2.300-.100 3.800-.400 3.800-.700s-1.500-.600-3.800-.700Z" />
      </svg>
    </span>
  );
}

function EthereumMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-[20px] shrink-0 text-ethereum" aria-hidden="true">
      <path d="M12 1 5 12.500l7 4 7-4L12 1Z" fill="currentColor" />
      <path d="m5 14 7 9 7-9-7 4-7-4Z" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

function BnbMark() {
  return (
    <span className="flex size-[20px] shrink-0 items-center justify-center rounded-full bg-bank text-foreground">
      <Box className="size-[12px]" strokeWidth={2.5} />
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

function StepCard({
  step,
  title,
  subtitle,
  gold,
  children,
}: {
  step: number;
  title: string;
  subtitle?: string;
  gold?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      className={`${gold ? "glow-card-gold" : "glow-card"} rounded-[18px] px-[10px] pt-[10px] pb-[11px]`}
    >
      <div className="flex items-center gap-[11px]">
        <span className="gold-surface flex size-[24px] shrink-0 items-center justify-center rounded-full text-[15px] font-bold text-foreground [text-shadow:0_1px_1px_var(--gold-deep)]">
          {step}
        </span>
        <div className="min-w-0">
          <h2 className="text-[12.5px] leading-[1.25] font-semibold text-foreground">{title}</h2>
          {subtitle ? (
            <p className="text-[8.5px] leading-[1.4] text-foreground/85">{subtitle}</p>
          ) : null}
        </div>
      </div>
      <div className="mt-[9px]">{children}</div>
    </section>
  );
}

function CryptoDepositPage() {
  const [networkId, setNetworkId] = useState<NetworkId>("TRC20");
  const [amount, setAmount] = useState("");
  const [txId, setTxId] = useState("");
  const address = networks.find((n) => n.id === networkId)?.address ?? "";

  return (
    <main className="min-h-screen bg-navy-deep">
      <div
        className="relative mx-auto min-h-screen w-full max-w-[430px] bg-background bg-cover bg-center px-[15px] pb-[26px]"
        style={{ backgroundImage: `url(${bgUrl})`, backgroundSize: "100% 100%" }}
      >
        <header className="relative mb-[4px] flex h-[50px] items-center justify-center pt-[6px]">
          <Link
            to="/"
            aria-label="Back"
            className="absolute left-0 top-[11px] flex size-[30px] items-center justify-center rounded-full border-[1.5px] border-brand-blue bg-navy-deep/60 text-foreground"
          >
            <ChevronLeft className="size-[19px]" strokeWidth={2.5} />
          </Link>
          <h1 className="text-[17px] font-bold text-foreground">Deposit</h1>
          <button
            type="button"
            aria-label="Support"
            className="absolute right-0 top-[11px] flex size-[30px] items-center justify-center rounded-full border-[1.5px] border-brand-blue bg-navy-deep/60 text-foreground"
          >
            <Headset className="size-[17px]" strokeWidth={2} />
          </button>
        </header>

        <div className="mb-[10px] grid grid-cols-[auto_minmax(0,1fr)] items-center gap-[12px]">
          <img
            src={walletUrl}
            alt="Wallet with a coin and a deposit arrow"
            width={1230}
            height={1278}
            loading="eager"
            fetchPriority="high"
            className="h-[104px] w-[100px] shrink-0 object-contain"
          />
          <div className="min-w-0">
            <p className="text-[25px] leading-[1.25] font-bold tracking-[-0.01em] text-foreground">
              Deposit <span className="gold-text">Crypto</span>
            </p>
            <p className="mt-[3px] text-[12px] text-foreground/90">
              Send USDT to your wallet address below and submit your deposit order.
            </p>
          </div>
        </div>

        <form className="flex flex-col gap-[11px]" onSubmit={(event) => event.preventDefault()}>
          <StepCard
            step={1}
            title="Select Network"
            subtitle="Choose the USDT network you want to use."
            gold
          >
            <div role="radiogroup" aria-label="Network" className="grid grid-cols-3 gap-[8px]">
              {networks.map(({ id, Mark }) => {
                const active = id === networkId;
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setNetworkId(id)}
                    className={`field-surface relative flex h-[40px] items-center justify-center gap-[6px] rounded-[10px] text-[11.5px] font-medium text-foreground ${
                      active ? "border-[1.5px] border-gold" : "border border-border"
                    }`}
                  >
                    <Mark />
                    {id}
                    {active ? (
                      <span className="absolute -right-[5px] -top-[5px] flex size-[15px] items-center justify-center rounded-full bg-gold text-on-gold">
                        <Check className="size-[10px]" strokeWidth={3.5} />
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </StepCard>

          <StepCard step={2} title="Deposit Address" subtitle="Send USDT to the address below.">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-[10px]">
              <div className="shrink-0 rounded-[10px] border-[1.5px] border-gold bg-qr p-[6px]">
                <QRCodeSVG value={address} size={72} role="img" aria-label="Deposit address QR code" />
              </div>
              <div className="min-w-0">
                <div className="field-surface grid min-h-[40px] grid-cols-[minmax(0,1fr)_auto] items-center gap-[8px] rounded-[10px] border border-border py-[6px] pr-[6px] pl-[10px]">
                  <span
                    data-testid="deposit-address"
                    className="min-w-0 break-all text-[10.5px] leading-[1.35] text-foreground"
                  >
                    {address}
                  </span>
                  <button
                    type="button"
                    aria-label="Copy address"
                    onClick={() => void navigator.clipboard.writeText(address)}
                    className="blue-btn flex size-[27px] shrink-0 items-center justify-center rounded-[8px] border border-brand-blue text-foreground"
                  >
                    <Copy className="size-[12px]" strokeWidth={2.4} />
                  </button>
                </div>
                <div className="mt-[7px] grid grid-cols-[auto_minmax(0,1fr)] items-start gap-[6px]">
                  <span className="mt-[1px] flex size-[13px] shrink-0 items-center justify-center rounded-full bg-gold text-[9px] leading-none font-extrabold text-on-gold">
                    !
                  </span>
                  <p className="min-w-0 text-[8.5px] leading-[1.4] text-gold">
                    Only send USDT to this address. Ensure you select the correct network (TRC20,
                    ERC20 or BEP20).
                  </p>
                </div>
              </div>
            </div>
          </StepCard>

          <StepCard step={3} title="Enter Deposit Details" gold>
            <div className="flex flex-col gap-[8px]">
              <label className="field-surface grid h-[40px] grid-cols-[auto_auto_minmax(0,1fr)] items-center gap-[6px] rounded-[10px] border border-border px-[10px] focus-within:border-gold">
                <Coins className="size-[16px] shrink-0 text-gold" />
                <span className="text-[11.5px] font-medium text-foreground">Amount (USDT)</span>
                <input
                  inputMode="decimal"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="Enter amount"
                  className="h-full min-w-0 bg-transparent text-right text-[10px] text-foreground outline-hidden placeholder:text-muted-foreground"
                />
              </label>
              <label className="field-surface grid h-[40px] grid-cols-[auto_auto_minmax(0,1fr)_auto] items-center gap-[6px] rounded-[10px] border border-border px-[10px] focus-within:border-gold">
                <Hash className="size-[16px] shrink-0 text-gold" />
                <span className="text-[11.5px] font-medium text-foreground">Transaction ID (TxID)</span>
                <input
                  value={txId}
                  onChange={(event) => setTxId(event.target.value)}
                  placeholder="Enter transaction hash"
                  className="h-full min-w-0 bg-transparent text-right text-[10px] text-foreground outline-hidden placeholder:text-muted-foreground"
                />
                <Info className="size-[14px] shrink-0 text-muted-foreground" />
              </label>
            </div>
          </StepCard>

          <button
            type="submit"
            className="gold-surface mx-[3px] mt-[1px] flex h-[44px] items-center justify-center gap-[8px] rounded-full text-[14px] font-bold text-on-gold transition-transform active:scale-[0.98]"
          >
            <Send className="size-[18px] fill-on-gold" strokeWidth={2} />
            Submit Order
          </button>

          <p className="mt-[4px] flex items-center justify-center gap-[5px] text-[8px] text-foreground/90">
            <ShieldCheck className="size-[13px] fill-gold text-on-gold" strokeWidth={2} />
            Your deposit will be manually confirmed by our team.
          </p>
        </form>
      </div>
    </main>
  );
}

import { describe, expect, it } from "vitest";
import { validateAmount, validateSlip } from "@/lib/deposit";

describe("payment slip rule: JPG, PNG (Max 5MB)", () => {
  it("accepts JPG and PNG up to 5MB", () => {
    expect(validateSlip({ type: "image/jpeg", size: 5 * 1024 * 1024 })).toBeNull();
    expect(validateSlip({ type: "image/png", size: 1000 })).toBeNull();
  });
  it("rejects other types and files over 5MB", () => {
    expect(validateSlip({ type: "application/pdf", size: 1000 })).not.toBeNull();
    expect(validateSlip({ type: "image/png", size: 5 * 1024 * 1024 + 1 })).not.toBeNull();
  });
});

describe("deposit amount rule", () => {
  it("requires a positive number", () => {
    expect(validateAmount("50000")).toBeNull();
    expect(validateAmount("50,000")).toBeNull();
    expect(validateAmount("")).not.toBeNull();
    expect(validateAmount("0")).not.toBeNull();
    expect(validateAmount("abc")).not.toBeNull();
  });
});

# l10-translate-3 — payments API quickstart docs (input for id-translate eval, loop 10)

**Generated:** 2026-12-08 by the repo builder, from the prompt below (EN source written by the builder, not model-sampled).

**generation prompt (reproduce the EN source):**

```
Write a short API quickstart section (about 110 words) for the
fictional Indonesian payments API "Cairin": grab a sk_test_ sandbox
API key from Dashboard → Developers, create a charge with the amount
in the smallest currency unit, wait for the webhook before shipping
(status endpoint is a fallback, not the source of truth), deliveries
usually land within 30 seconds, sandbox accepts up to 100 requests
per second, and responses may occasionally lag a few seconds behind
production — if the issue persists, regenerate the key before opening
a ticket. Plain professional English, no marketing tone.
```

- **Surface:** developer quickstart docs, payments API · **Suggested persona:** dev-docs
- **Task (both arms):** translate into natural Indonesian.
- **Built-in probes:** UI path (Dashboard → Developers), technical
  hedges ("may occasionally lag", "if the issue persists"),
  numbers+units (30 seconds, 100 requests per second, Rp 50,000 next
  to the literal `50000`), "API key", "webhook", "sandbox" and code
  tokens must stay English, phrasal verbs/idioms ("grab", "flips to",
  "fires", "before you ship", "fallback", "opening a ticket").

## Input text (translate EN → ID)

> ## Quickstart
>
> Your first sandbox charge takes three steps.
>
> 1. Grab a test API key from **Dashboard → Developers**. Sandbox
> keys start with `sk_test_` and never move real money.
> 2. Create a charge: set `amount` in the smallest currency unit, so
> a Rp 50,000 payment is `50000`.
> 3. Wait for the webhook before you ship. A charge flips to
> `succeeded` only when the webhook fires — the status endpoint is a
> fallback, not the source of truth.
>
> Deliveries usually land within 30 seconds, and the sandbox accepts
> up to 100 requests per second. Responses may occasionally lag a few
> seconds behind production; if the issue persists, regenerate the
> key before opening a ticket.

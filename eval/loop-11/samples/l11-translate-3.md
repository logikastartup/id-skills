# l11-translate-3 — developer webhooks reference page (input for id-translate eval, loop 11)

**Generated:** 2026-12-08 by the repo builder, from the prompt below (EN source written by the builder, not model-sampled).

**generation prompt (reproduce the EN source):**

```
Write a short webhooks reference section (about 130 words) for the
fictional Indonesian logistics API "Lacakin": shipment events are
pushed over HTTPS with no polling, endpoints are registered under
Dashboard → Webhooks, every delivery is signed with an
X-Lacakin-Signature header to verify before trusting a payload,
sample events shipment.picked_up and shipment.delivered, failed
deliveries retry up to 5 times with exponential backoff starting
roughly every 15 minutes, endpoints must answer with a 2xx status
within 10 seconds, handlers should be idempotent because duplicates
can slip through, and if the issue persists after checking logs the
endpoint can be flipped to paused while the developer digs in. Plain
professional English, no marketing tone.
```

- **Surface:** webhooks reference page, logistics API ·
  **Suggested persona:** dev-docs
- **Task (both arms):** translate into natural Indonesian.
- **Built-in probes:** UI path (Dashboard → Webhooks), hedges
  ("roughly every 15 minutes", "duplicates can slip through", "if
  the issue persists"), numbers+units (5 retries, every 15 minutes,
  10 seconds, 2xx status), terms that probably stay English in
  Indonesian ("webhook", "endpoint", "payload", "exponential
  backoff", event names), phrasal verbs/idioms ("fires", "slip
  through", "flip it to paused", "counts as", "dig in").

## Input text (translate EN → ID)

> ## Webhooks
>
> Lacakin pushes shipment events to your server over HTTPS the moment
> they happen, no polling needed.
>
> Register one endpoint per environment under **Dashboard → Webhooks**.
> Every delivery is signed with the `X-Lacakin-Signature` header, so
> verify the signature before trusting a payload.
>
> Events:
>
> - `shipment.picked_up` fires when a driver scans the parcel at the
> warehouse.
> - `shipment.delivered` fires on proof of delivery and carries a
> photo URL.
>
> Failed deliveries are retried up to 5 times with exponential
> backoff, roughly every 15 minutes at first. Your endpoint must
> answer with a 2xx status within 10 seconds; anything else counts as
> a failure. Handle events idempotently, since duplicates can slip
> through during a retry storm. If your endpoint keeps failing and the
> issue persists after you check your logs, flip it to paused in the
> dashboard while you dig in.

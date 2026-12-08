# l11-translate-5 — customer-support escalation macro (input for id-translate eval, loop 11)

**Generated:** 2026-12-08 by the repo builder, from the prompt below (EN source written by the builder, not model-sampled).

**generation prompt (reproduce the EN source):**

```
Write a short customer-support escalation macro (about 130 words):
the canned reply sent by the fictional Indonesian e-commerce store
tool "TokoLancar" when a merchant's order-sync failure is escalated.
The case moves to the senior support team, who pick it up within 1
business day. While they dig deeper, three things help: keep the
store connected under Settings → Integrations because disconnecting
resets the queue and wipes the logs, note when the last order came
through and roughly how many are missing, and hold off on retrying
the sync more than once or twice because hammering it can trigger a
30-minute cooldown. Escalations may take a little longer on Mondays,
and if the issue persists past that a human, not a bot, takes over
the reply. Professional, calm English.
```

- **Surface:** support escalation macro, e-commerce store tool ·
  **Suggested persona:** shopee-ibu
- **Task (both arms):** translate into natural Indonesian.
- **Built-in probes:** UI path (Settings → Integrations), hedges
  ("may take a little longer on Mondays", "if the issue persists"),
  numbers+units (case #48213, 1 business day, 30-minute cooldown),
  terms that probably stay English in Indonesian ("case",
  "order-sync", "logs", "cooldown", "sync"), phrasal verbs/idioms
  ("picks it up", "dig deeper", "came through", "hold off",
  "hammering it", "take over").

## Input text (translate EN → ID)

> Subject: Your case [#48213] is now with our senior team
>
> Hi [Merchant name],
>
> Thanks for your patience. I've escalated your order-sync case to
> our senior support team. They look into integration failures like
> yours, and one of them picks it up within 1 business day.
>
> While we dig deeper, three things help us move faster:
>
> 1. Keep the store connected in **Settings → Integrations**.
> Disconnecting resets the queue and can wipe the logs we need.
> 2. Note when the last order came through and roughly how many are
> missing.
> 3. Hold off on retrying the sync more than once or twice.
> Hammering it can put your store into a 30-minute cooldown.
>
> Escalations may take a little longer on Mondays. If the issue
> persists past that, reply to this email and a human, not a bot,
> will take over.

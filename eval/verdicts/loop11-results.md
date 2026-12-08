# loop 11 — results (2026-12-08)

The post-loop-9 skills on 25 fresh held-out samples, scored blind by two
judges. Same model both arms, fresh judges, per-sample randomized order,
forced picks, no reruns. **Skill arm: 20/25 by GLM-5.4 low,
20/25 by Gemini fast, 18/25 picked by both.** Directional,
not statistics (n=5 per skill). Arms, verdicts and the order used:
[`loop11-arms.md`](loop11-arms.md).

| Skill | GLM-5.4 low | Gemini fast | Both judges pick the skill arm | Lost on both judges |
|---|---|---|---|---|
| id-copy | 4/5 | 4/5 | 3/5 | — |
| id-translate | 5/5 | 5/5 | 5/5 | — |
| id-humanizer | 3/5 | 3/5 | 2/5 | humanizer-1 |
| id-longform | 3/5 | 3/5 | 3/5 | longform-1, longform-5 |
| id-social | 5/5 | 5/5 | 5/5 | — |
| **All** | **20/25** | **20/25** | **18/25** | humanizer-1, longform-1, longform-5 |

Agreement: the two judges picked the same arm on 21/25 samples. They split on
copy-3 (GLM: skill, Gemini: no-skill); copy-5 (GLM: no-skill, Gemini: skill); humanizer-3 (GLM: skill, Gemini: no-skill); humanizer-4 (GLM: no-skill, Gemini: skill).

## Per-sample picks

| Sample | Judge persona | V1 | V2 | GLM pick | Gemini pick | Winner |
|---|---|---|---|---|---|---|
| copy-1 | shopee-ibu | Arm B | Arm A | V1 = skill | V1 = skill | skill |
| copy-2 | tiktok-viewer | Arm B | Arm A | V1 = skill | V1 = skill | skill |
| copy-3 | wa-buyer | Arm A | Arm B | V2 = skill | V1 = no-skill | split |
| copy-4 | fb-user | Arm A | Arm B | V2 = skill | V2 = skill | skill |
| copy-5 | startup-linkedin | Arm A | Arm B | V1 = no-skill | V2 = skill | split |
| translate-1 | fb-user | Arm B | Arm A | V1 = skill | V1 = skill | skill |
| translate-2 | wa-buyer | Arm B | Arm A | V1 = skill | V1 = skill | skill |
| translate-3 | dev-docs | Arm B | Arm A | V1 = skill | V1 = skill (not strict JSON) | skill |
| translate-4 | tiktok-viewer | Arm A | Arm B | V2 = skill | V2 = skill | skill |
| translate-5 | shopee-ibu | Arm A | Arm B | V2 = skill | V2 = skill (not strict JSON) | skill |
| humanizer-1 | wa-buyer | Arm A | Arm B | V1 = no-skill | V1 = no-skill | no-skill |
| humanizer-2 | startup-linkedin | Arm B | Arm A | V1 = skill | V1 = skill | skill |
| humanizer-3 | fb-user | Arm B | Arm A | V1 = skill | V2 = no-skill | split |
| humanizer-4 | shopee-ibu | Arm B | Arm A | V2 = no-skill | V1 = skill | split |
| humanizer-5 | tiktok-viewer | Arm A | Arm B | V2 = skill | V2 = skill | skill |
| longform-1 | shopee-ibu | Arm A | Arm B | V1 = no-skill | V1 = no-skill | no-skill |
| longform-2 | wa-buyer | Arm A | Arm B | V2 = skill | V2 = skill (not strict JSON) | skill |
| longform-3 | startup-linkedin | Arm B | Arm A | V1 = skill (not strict JSON) | V1 = skill | skill |
| longform-4 | tiktok-viewer | Arm A | Arm B | V2 = skill | V2 = skill | skill |
| longform-5 | fb-user | Arm A | Arm B | V1 = no-skill | V1 = no-skill | no-skill |
| social-1 | tiktok-viewer | Arm B | Arm A | V1 = skill | V1 = skill | skill |
| social-2 | tiktok-viewer | Arm A | Arm B | V2 = skill | V2 = skill | skill |
| social-3 | startup-linkedin | Arm B | Arm A | V1 = skill | V1 = skill | skill |
| social-4 | startup-linkedin | Arm B | Arm A | V1 = skill | V1 = skill | skill |
| social-5 | fb-user | Arm A | Arm B | V2 = skill | V2 = skill | skill |

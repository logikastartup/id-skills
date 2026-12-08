<div align="center">

# id-skills

**Agent skills that make AI write Indonesian like a person, not a textbook.**

Seven skills for Claude Code and any agent that has a skills folder:
marketing copy, translation, long-form articles, social posts, de-slopping
existing text, and the blind reader test that keeps them honest.

**7 skills · 17/25 blind-test wins · results from 2026-12-08 · MIT license**

[What the scores mean](#eval-results)

**English** · [Bahasa Indonesia](README.id.md)

</div>

## The problem

Ask a general AI model to write Indonesian and you get a recognizable
accent: stiff textbook formality, English metaphors carried over word for
word, too much enthusiasm, and "Anda" where a seller would say "Kak". A
buyer notices in one line. Here is a real pair from the eval, same model
both times:

| Without the skill | With `id-copy` |
|---|---|
| "Kuota terbatas, siapa cepat dia dapat. Yuk amankan slotnya sekarang, Kak!" | "Halo Kak 😊 Dapur Tante Yuli buka pre-order paket makan siang mingguan nih." … "Mau ikutan minggu depan? Balas pesan ini aja." |

The reader who judged it, playing a WhatsApp buyer: *"VERSION 2 reads like
a real person chatting on WhatsApp — short, particles, price and deadline
stated, and an easy question to reply to"*.

## The skills

A **skill** is a small folder of instructions an agent loads only when the
task needs it. Each one here is a short router plus component files.

| Skill | Use it when you need… | Blind reader test |
|---|---|---|
| [`id-copy`](id-copy/SKILL.md) | Indonesian marketing copy: product pages, captions, chat broadcasts | **5/5** |
| [`id-social`](id-social/SKILL.md) | TikTok scripts, LinkedIn posts, Facebook posts | **5/5** |
| [`id-translate`](id-translate/SKILL.md) | English → Indonesian that reads written, not translated | **4/5** |
| [`id-humanizer`](id-humanizer/SKILL.md) | Stiff, machine-sounding Indonesian made human, voice kept | **2/5** |
| [`id-longform`](id-longform/SKILL.md) | Articles and newsletters | **1/5** |
| [`id-reader`](id-reader/SKILL.md) | A second opinion: a named reader type grades your text | judges the others |
| [`id-bench`](id-bench/SKILL.md) | Your own blind A/B on two or more versions of a text | runs the test |

The scores come from the latest full evaluation, run 2026-12-08. They are
small-sample and two skills scored badly — the details are below, losses
included.

## Eval results

**How the test works.** The same model writes each sample twice: once with
a plain instruction and no skill, once with the skill loaded. A fresh
"reader" — an agent playing a specific Indonesian reader, such as a
marketplace-shopping mother or a developer — sees both versions under
neutral labels, in an order randomized per sample, and must pick one. The
reader does not know which version used the skill.

| Skill | Reader picked the skill's version | Where it lost |
|---|---|---|
| id-copy | 5 of 5 | — |
| id-social | 5 of 5 | — |
| id-translate | 4 of 5 | a template placeholder left in English |
| id-humanizer | 2 of 5 | rewritten text read reorganized, not re-voiced |
| id-longform | 1 of 5 | announced honesty, clunky sentences, vague action paths |
| **Total** | **17 of 25** | |

Five samples per skill, so these numbers show direction, not proof. The
readers are AI agents playing a reader type, not people. Every arm, every
verdict and the order used are kept:
[`loop10-results.md`](eval/verdicts/loop10-results.md) ·
[`loop10-arms.md`](eval/verdicts/loop10-arms.md).

### id-copy — 5/5

| Without | With |
|---|---|
| "Kuota terbatas, siapa cepat dia dapat. Yuk amankan slotnya sekarang, Kak!" | "Pre-order ditutup tiap Jumat ya, Kak. Mau ikutan minggu depan? Balas pesan ini aja." |

The pressure moved from an invented quota to the real Friday deadline.
→ [`id-copy-before-after.md`](eval/before-after/id-copy-before-after.md)

### id-social — 5/5

A TikTok script for a study app before exams. The two openings are
close; the difference is at the end.

| | Without | With |
|---|---|---|
| Opening line | "Besok PAS dan baru buka buku jam segini?" | "Besok PAS, baru buka buku malam ini?" |
| Closing line | "Komen 'PAS' sekarang, sementara jadwal belajarnya belum ngejar deadline." | "Komen PAS di video ini buat dapet kode PAS14 — masa cobanya diperpanjang jadi 14 hari." |

The reader: *"Version 1 gets to the point faster and ends clean with a
one-word comment ask"*, and on the other closing line: *"made me squint".
→ [`id-social-before-after.md`](eval/before-after/id-social-before-after.md)

### id-translate — 4/5

API quickstart docs, English to Indonesian.

| Without | With |
|---|---|
| "Pembayaran sandbox pertama Anda terdiri dari tiga langkah." | "Tiga langkah untuk charge sandbox pertama." |

The developer who read it: *"VERSION 2 baca seperti ditulis dev Indonesia
asli"*. The one loss is its own lesson: the skill warmed the tone and
still left "Halo [First name]," in an email, which a wary reader read as a
mass template.
→ [`id-translate-before-after.md`](eval/before-after/id-translate-before-after.md)

### id-humanizer — 2/5

What worked: the writer's own aside stayed in the writer's shape —
*"(Bu, helm anaknya jangan lupa dibawa ya. Pak Hendra di pos sudah dua
kali nyimpen helm titipan karena raknya penuh.)"*. The reader: *"catatan
helmnya … beneran terasa manusia"*.

What did not: in three samples the rewrite read tidied rather than
re-voiced — *"Versi 2 infonya sama dan lengkap, tapi dingin kayak pengumuman
mading, dan sisi manusiawinya kelihatan disisipkan."*
→ [`id-humanizer-before-after.md`](eval/before-after/id-humanizer-before-after.md)

### id-longform — 1/5

The weakest result, kept as found. The no-skill version was looser and
more concrete about what to do next. The skill's version announced its
own honesty — *"kami tidak akan membungkusnya dengan kata-kata manis"* — and
the reader counted it: *"V2 leans on staged honesty twice"*.
→ [`id-longform-before-after.md`](eval/before-after/id-longform-before-after.md)

### id-reader and id-bench

`id-reader` is the judging half: a reader type reads once, in character,
and names the exact line that lost them. On the first wild sample set it
flipped 4 of 5 texts. `id-bench` is that discipline turned into a tool:
blind labels, recorded random order, forced picks, everything kept.
→ [`id-reader-before-after.md`](eval/before-after/id-reader-before-after.md) ·
[`id-bench-before-after.md`](eval/before-after/id-bench-before-after.md)

## How a test is run

1. **Two versions, one model.** Plain instruction versus skill. Nothing
   else differs.
2. **Strip the paperwork.** The skill's process notes and tag lines are
   removed, so only the text is judged.
3. **Blind labels.** The reader sees "VERSION 1" and "VERSION 2". Which is
   which is randomized per sample and written down first.
4. **One fresh reader per sample.** It sees only its reader profile and the
   two versions, and must pick one, even if the choice is close.
5. **No re-runs.** A loss is a finding about the skill. It is recorded,
   not retried until it wins.

Full procedure: [`eval/run.md`](eval/run.md) ·
[`id-bench/references/protocol.md`](id-bench/references/protocol.md)

## Install

Copy a skill folder into your agent's skills directory — for Claude Code
that is `~/.claude/skills/` or `.agents/skills/`; other agents have an
equivalent folder.

```bash
git clone https://github.com/logikastartup/id-skills.git
cp -r id-skills/id-copy id-skills/id-reader ~/.claude/skills/
```

- Every writing skill works on its own.
- `id-bench` needs `id-reader`'s reader profiles — copy both.
- Shared files are versioned copies with a `copied-from:` header. To
  update, copy again; do not edit in place.
- Sources ride along: dictionary entries, real campaigns and dated slang
  are marked as such, and anything unsourced is labelled.

## Earlier rounds

| Round | Date | What it asked | Result |
|---|---|---|---|
| Loops 3, 5, 7 | 2026-10-31 | The first version of all five skills | 19/25 for the skill |
| Loop 7 | 2026-10-31 | Is a skill written in Indonesian better, for `id-copy`? | 3/3 yes |
| Loop 8 | 2026-10-31 | Same question for `id-humanizer` | 2/3 no |
| Loop 10 | 2026-12-08 | The refined skills on fresh samples | 17/25 |

The instruction-language question got two different answers, so the
skills stay in English and both records are published:
[`instrlang-ab.md`](eval/verdicts/instrlang-ab.md) ·
[`instrlang-ab-2.md`](eval/verdicts/instrlang-ab-2.md). Earlier A/Bs:
[`ab-test.md`](eval/verdicts/ab-test.md) ·
[`loop7-arms.md`](eval/verdicts/loop7-arms.md) ·
[`results.md`](eval/verdicts/results.md).

## What's inside

```
id-copy/          marketing copy (router + register · tells · codeswitch · platforms)
id-social/        tiktok · linkedin · facebook
id-translate/     EN→ID with a fact ledger + transformation bank
id-longform/      articles and newsletters (angle · moves · ban-list)
id-humanizer/     de-slop any Indonesian text (voice ledger)
id-reader/        the verdict protocol + 6 reader profiles
id-bench/         the blind A/B harness
eval/             samples → arms → verdicts → before/after exhibits
  loop-10/        the latest run, start to finish
```

## Status and limits

Built and evaluated starting 2026-10-31 by Bobby Heykal
([timai.id](https://timai.id)) with agent tooling. The current picture:

- **Strong for short copy:** product text, chat broadcasts, social.
- **Weak for long-form:** four of five articles lost to the plain model.
  Treat `id-longform` as experimental.
- **A sharpening pass, not a native ear.** Every output still says: hand it
  to an Indonesian reader before publishing.
- **Slang ages.** Check the dates in `codeswitch.md` before trusting any
  slang-bearing line.

Something read wrong to you? That is an issue or a pull request;
corrections land in the repo.

## License

MIT — copy the skills, ship better Indonesian.

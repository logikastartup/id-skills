<div align="center">

# id-skills

**Agent skills that make AI write Indonesian like a person, not a textbook.**

Seven skills for Claude Code and any agent that has a skills folder:
marketing copy, translation, long-form articles, social posts, de-slopping
existing text, and the blind reader test that keeps them honest.

**7 skills · 20/25 blind-test wins, confirmed by two judges · results from 2026-12-08 · MIT license**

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
| [`id-copy`](id-copy/SKILL.md) | Indonesian marketing copy: product pages, captions, chat broadcasts | **4/5** |
| [`id-social`](id-social/SKILL.md) | TikTok scripts, LinkedIn posts, Facebook posts | **5/5** |
| [`id-translate`](id-translate/SKILL.md) | English → Indonesian that reads written, not translated | **5/5** |
| [`id-humanizer`](id-humanizer/SKILL.md) | Stiff, machine-sounding Indonesian made human, voice kept | **3/5** |
| [`id-longform`](id-longform/SKILL.md) | Articles and newsletters | **3/5** |
| [`id-reader`](id-reader/SKILL.md) | A second opinion: a named reader type grades your text | judges the others |
| [`id-bench`](id-bench/SKILL.md) | Your own blind A/B on two or more versions of a text | runs the test |

The scores come from the latest full evaluation, run 2026-12-08. They are
small-sample and two skills still lose often — the details are below,
losses included.

## Eval results

**How the test works.** The same model writes each sample twice: once with
a plain instruction and no skill, once with the skill loaded. A fresh
"reader" — an agent playing a specific Indonesian reader, such as a
marketplace-shopping mother or a developer — sees both versions under
neutral labels, in an order randomized per sample, and must pick one. The
reader does not know which version used the skill. In this round two
separate judges scored every sample: GLM-5.4 and Gemini.

| Skill | GLM-5.4 picked the skill's version | Gemini picked it | Where it lost |
|---|---|---|---|
| id-copy | 4 of 5 | 4 of 5 | two samples split between the judges, one each way |
| id-social | 5 of 5 | 5 of 5 | — |
| id-translate | 5 of 5 | 5 of 5 | — |
| id-humanizer | 3 of 5 | 3 of 5 | a WhatsApp message rewritten with "Anda" and a "Perihal" line |
| id-longform | 3 of 5 | 3 of 5 | a price-rise letter that apologised for itself, and one draft with edit notes left in |
| **Total** | **20 of 25** | **20 of 25** | |

The two judges agreed on 21 of 25 picks. Five samples per skill, so these
numbers show direction, not proof. The readers are AI agents playing a
reader type, not people. Every arm, every verdict and the order used are
kept:
[`loop11-results.md`](eval/verdicts/loop11-results.md) ·
[`loop11-arms.md`](eval/verdicts/loop11-arms.md).

### id-copy — 4/5

A caption for handmade leather sandals.

| Without | With |
|---|---|
| "Drop baru udah ready, bestie! 👡✨" · "Stoknya nggak banyak, siapa cepat dia dapat." | "Sandal kulit handmade, Rp120rb. Rilisan pertama dari Jejak Pagi." · "Minat? Cek link di bio, atau DM aja." |

The reader: *"Versi 1 kedengeran kayak orang, bukan template iklan."*
→ [`id-copy-before-after.md`](eval/before-after/id-copy-before-after.md)

### id-social — 5/5

A LinkedIn post by a data analyst. Both openings say the same thing; one
takes longer to get there.

| | Without | With |
|---|---|---|
| Opening line | "Satu angka yang tepat mengubah keputusan. Ini ceritanya." | "Satu angka mengubah keputusan di tim kami bulan Oktober: 41%." |
| Closing line | "Kalau kamu pekerja startup Indonesia yang pernah mengalami hal serupa, share di komentar, ya." | "Angka terakhir apa yang mengubah keputusan di tim kamu?" |

The reader: *"VERSION 1 masuk langsung ke angka tanpa build-up 'Ini ceritanya' dan
tanpa CTA dobal di akhir."*
→ [`id-social-before-after.md`](eval/before-after/id-social-before-after.md)

### id-translate — 5/5

A security email, English to Indonesian.

| Without | With |
|---|---|
| "Halo [First name]," · "two-factor authentication" | "Halo [Nama depan]," · "autentikasi dua faktor" |

The reader: *"Versi 2 masih banyak Inggrisnya dan sapaan saja belum
diterjemahkan, jadi saya curiga dan tidak berani ikuti."*
→ [`id-translate-before-after.md`](eval/before-after/id-translate-before-after.md)

### id-humanizer — 3/5

A library reminder sent as a WhatsApp message. The no-skill version kept
the clerk's "Bapak"; the skill's version came out formal.

| Without | With |
|---|---|
| "Halo Pak Yusuf Hartono (kartu anggota 4512-8893)" | "Perihal: Pengingat jatuh tempo — buku kembali Senin, 14 Desember 2026" |

The reader: *"Versi 2 ber-'Perihal' dan 'Anda' sehingga terbaca seperti
blast template"* The two wins went to messages that were shorter and
kept the sender's own voice.
→ [`id-humanizer-before-after.md`](eval/before-after/id-humanizer-before-after.md)

### id-longform — 3/5

Better than the last round (1/5), and level with `id-humanizer` on the
lowest score. The win, a co-working
booking notice: the reader liked *"Lebih baik bingung di portal sekarang,
saat WhatsApp masih bisa membantu"*. The loss, a price-change letter: the
skill's version said *"Kami tidak akan mengatakan ini sudah sempurna"* and
the reader called it *"kebanyakan paragraf curhat panjang dan defensif"* One more
loss was a draft that reached the judge with edit notes still in the text.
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
| Loop 10 | 2026-12-08 | The refined skills on fresh samples, one judge | 17/25 |
| Loop 11 | 2026-12-08 | Same skills, new samples, two judges (GLM-5.4 + Gemini) | 20/25 by both |

The first blind A/B, in loop 3, picked the skill's version two out of
two. The instruction-language question got two different answers, so the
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
  loop-10/        the previous run, start to finish
  loop-11/        the latest run, two judges, start to finish
```

## Status and limits

Built and evaluated starting 2026-10-31 by Bobby Heykal
([timai.id](https://timai.id)) with agent tooling. The current picture:

- **Strong for short copy:** product text, chat broadcasts, social.
- **Weakest for long-form and for re-voicing:** two of five articles and
  two of five rewrites lost to the plain model (`id-longform` and
  `id-humanizer`, both 3/5). Treat `id-longform` as the one to check
  before publishing.
- **A sharpening pass, not a native ear.** Every output still says: hand it
  to an Indonesian reader before publishing.
- **Slang ages.** Check the dates in `codeswitch.md` before trusting any
  slang-bearing line.

Something read wrong to you? That is an issue or a pull request;
corrections land in the repo.

## License

MIT — copy the skills, ship better Indonesian.

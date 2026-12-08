# id-humanizer — before / after

The claim, stated plainly: **0/2 in loop 5 — then 3/3 in loop 7 after
the fix.** Aggregate **3/5**, and the turnaround is the story: both
loop-5 losses pointed at one defect, fixed the same day; loop 7's
three fresh samples (CS broadcast, LinkedIn post, product update) all
went to the skill arm. This exhibit shows the original loss, not a
curated win — a humanizer must be judged on what it does to formula,
not on vibes.

**Latest result: 3/5 by both judges in loop 11 (2026-12-08)**, up from 2/5 in loop 10 — that run is in the
last section of this page. The sections above it are the earlier rounds,
kept as history.

## Before (the input's machine layer)

Sample humanize-1, a stiff internal announcement (generation prompt
embedded in the sample file):

> Di era digital yang serba cepat ini, RuteKita senantiasa berkomitmen
> untuk memberikan pelayanan terbaik bagi para pengguna; … Demikian
> pengumuman ini kami sampaikan; atas perhatian dan kerja sama para
> pengguna, kami ucapkan terima kasih.

## After (the skill arm — and why it lost)

The skill arm cleaned the era opener, protected every fact — and kept
the closing formulas, judging them a genre convention:

> Perubahan ini kami lakukan sebagai bentuk komitmen untuk
> meningkatkan kualitas pelayanan demi kepuasan mitra dan pengguna. …
> Demikian pengumuman ini kami sampaikan. Atas perhatian dan kerja
> sama pengguna, kami ucapkan terima kasih.

The blind reader (fb-user) flagged exactly those lines: *"saya seperti
membaca surat dari kantor kelurahan… 'demikian pengumuman ini kami
sampaikan' — itu penutup surat resmi yang distempel, bukan yang
diucapkan orang."* The no-skill arm cut the ceremony and won both samples' picks.

## What the skill got right (the reader confirmed it)

- Every number and fact survived verbatim — on the losing humanize-2
  arm, the judge still opened *"Faktanya lengkap — 12 toko, 94%, 2 toko
  macet…"*.
- Its flag of the agent-less passive was correct process: the judge
  pressed the same question on both arms — on the winning one, *"'sudah
  dijadwalkan' tetap nggak bilang siapa ownernya…"* — the exact question
  the skill's change list had raised.

## The fix

`voice.md` now says it outright: **"Formulaic closers are tells, not
voice."** — default cut/compress, keep only for official surat dinas.
The fix postdates the loop-5 A/B (no reruns — re-measuring takes new
samples) — so read the loop-5 half as a loss with its root cause, not
a vindication. **Loop 7 supplied the new samples** (fix in place) and
the skill arm swept 3/3: the WA reader *"[rasanya] kayak notifikasi
kurir yang beneran… aku screenshot jadwalnya"*; the LinkedIn reader
*"ini suara orang yang benar-benar ada di timeline saya… saya nggak
merasa dimanipulasi untuk komen"*; the dev reader *"ini kayak changelog
yang ditulis, bukan diterjemahkan."* Full arms + JSONs both rounds:
[`humanize-ab.md`](../verdicts/humanize-ab.md) ·
[`loop7-arms.md`](../verdicts/loop7-arms.md) · inputs:
[`humanize-1.md`](../samples/humanize-1.md)–[`5.md`](../samples/humanize-5.md)

## Loop 10 — re-measured on fresh samples (2026-12-08)

**2/5.** Five new inputs (a school pickup notice, a cooperative's report
cover note, a clinic reminder, HR meeting notes, a water-maintenance
notice). A step back from loop 7's 3/3, recorded as found.

The wins kept the writer's aside in the writer's shape. Humanizer-1,
the school notice: (Bu, helm anaknya jangan lupa dibawa ya. Pak Hendra di pos sudah dua kali nyimpen helm titipan karena raknya penuh.)
The wa-buyer judge: catatan helmnya yang ditulis dalam kurung kayak afterthought beneran terasa manusia.

The three losses share one shape — the rewrite reads reorganized rather
than re-voiced:

- humanizer-2: Versi 2 infonya sama dan lengkap, tapi dingin kayak pengumuman mading, dan sisi manusiawinya kelihatan disisipkan.
- humanizer-3: V1's parenthetical Sekali lagi stumbles with no earlier mention to refer to.
- humanizer-4: the skill arm compressed a date range into 31 Desember 2026-1 Januari 2027 — V2 kehilangan kejelasan di range tanggal dan strukturnya kerasa direstrukturisasi secara mekanis.

Findings, open: a human aside should not move into a labelled aside, a
compressed fact must stay readable, and restructuring is not the job.
Full arms, verdicts and the order used: [`loop10-arms.md`](../verdicts/loop10-arms.md) · table: [`loop10-results.md`](../verdicts/loop10-results.md).

## Loop 11 — re-measured again, two judges (2026-12-08)

**3/5 by both judges** — up from 2/5, on new samples. One fresh agent per
arm (GLM-5.4 low), judged blind by GLM-5.4 low and by Gemini.

The loss both judges saw, humanizer-1 (a library reminder sent on
WhatsApp): the skill arm came out with "Perihal:" and "Anda". GLM:
"terbaca seperti blast template". Gemini: "Begitu baca kata 'Anda'
langsung ilfeel dan curiga kayak broadcast penipuan". The no-skill arm
kept the clerk's "Bapak". The lesson from loop 10 is the same one, seen
from the other side: the channel decides the register, and a chat message
stays a chat message.

The two wins (humanizer-2, humanizer-5) are shorter and keep the
sender's own asides. humanizer-3 and humanizer-4 are splits, one judge
each way.
[`loop11-results.md`](../verdicts/loop11-results.md) · [`loop11-arms.md`](../verdicts/loop11-arms.md).

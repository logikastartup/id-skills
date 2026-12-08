# humanize-2-B — id-humanizer output for sample l10-humanize-2 (fresh intake)

## 1. DETECT

- **Genre/surface:** cover note (surat pengantar) for a village cooperative's quarterly financial report, addressed to the members.
- **Register observed:** level 1 Baku-formal bureaucratic letter — "Kepada para anggota … yang terhormat", "Sehubungan dengan telah diselesaikannya", "dengan ini disampaikan bahwa", "tercatat sebesar", "akan dilaksanakan dalam", "bertempat di", full ceremonial closer.
- **Register expected:** level 2 semi-formal — a cover note from a cooperative chairman who is direct and familiar with his members (task voice). The respectful frame (Perihal line, Bapak/Ibu address) is genre-correct and stays; the bureaucratic passive machinery is the mismatch = tell #3.

## 2. VOICE LEDGER

- **Sentence rhythm:** short, plain report-style sentences after de-slop — a busy chairman writes like this.
- **Signature vocabulary:** the aside's "Oh ya" register and everyday words ("bisa", "bahas") belong to this voice; keep "koperasi", "pengawas", "Rapat Anggota" as the cooperative's own terms of art.
- **Humor/warmth markers:** the coffee aside (three cans left from last year's meeting, no coffee shopping needed for December) is voice gold — protect intact.
- **Formatting habits:** "Perihal:" subject line and the parenthetical aside at the end are both the document's habits — keep both.
- **Pronouns:** pengurus speaks as "kami"/"kita" (kept); members addressed as "Bapak/Ibu anggota" (kept, minus "para … yang terhormat").
- **Meaning ledger (inviolable):** report period July–September 2026; report handed to the pengawas for inspection; cash balance per 30 September 2026 Rp47.850.000; quarterly surplus Rp3.200.000; full report inspectable at the koperasi office Monday–Friday 08.00-14.00; via secretary Sari Wulandari 0857-3312-0089; discussion at Rapat Anggota Saturday 20 December 2026, 09.00 WIB, Balai Desa Sukamaju; three cans of coffee.

## 3. Cleaned text

```
Perihal: Surat Pengantar Laporan Keuangan Triwulan III 2026

Bapak/Ibu anggota sekalian,

Kami sudah menyelesaikan laporan keuangan periode Juli-September 2026
dan menyerahkannya ke pengawas untuk diperiksa. Saldo kas per
30 September 2026 Rp47.850.000, surplus triwulan Rp3.200.000.

Laporan lengkap bisa diperiksa di kantor koperasi, Senin-Jumat pukul
08.00-14.00, atau hubungi sekretaris, Sari Wulandari, di
0857-3312-0089.

Kita bahas bersama di Rapat Anggota, Sabtu 20 Desember 2026, pukul
09.00 WIB, di Balai Desa Sukamaju.

(Oh ya, kopi sisa rapat tahun lalu masih ada tiga kaleng di lemari
kantor, jadi untuk rapat Desember nanti tidak perlu belanja kopi lagi.)

Terima kasih, Bapak/Ibu. Sampai ketemu di rapat.
```

## 4. CHANGE LIST

| # | Line (short quote) | Tell / rule | What changed |
|---|---|---|---|
| 1 | "Kepada para anggota Koperasi Desa Sukamaju yang terhormat." | tells #12 "para" + ceremony bloat | "Bapak/Ibu anggota sekalian," — respectful address kept, "para/yang terhormat" ceremony dropped |
| 2 | "Sehubungan dengan telah diselesaikannya penyusunan … dengan ini disampaikan bahwa … telah diserahkan kepada pengawas" | tell #2 scaffolding + tell #5 agentless nominalized passives | rewritten active with the pengurus as subject: "Kami sudah menyelesaikan laporan keuangan periode Juli-September 2026 dan menyerahkannya ke pengawas untuk diperiksa." |
| 3 | "Saldo kas per tanggal 30 September 2026 tercatat sebesar Rp47.850.000, dengan surplus triwulan sebesar Rp3.200.000" | bureaucratic "tercatat sebesar / dengan … sebesar" | "Saldo kas per 30 September 2026 Rp47.850.000, surplus triwulan Rp3.200.000." — both figures byte-identical |
| 4 | "Laporan secara lengkap dapat diperiksa di kantor koperasi selama jam kerja Senin sampai Jumat" | tell #5 "dapat diperiksa" + wordiness | "Laporan lengkap bisa diperiksa di kantor koperasi, Senin-Jumat pukul 08.00-14.00" |
| 5 | "atau melalui sekretaris, Sari Wulandari, di nomor 0857-3312-0089" | tell #5 impersonal "melalui" | "atau hubungi sekretaris, Sari Wulandari, di 0857-3312-0089." — name and number intact |
| 6 | "Pembahasan laporan akan dilaksanakan dalam Rapat Anggota pada hari Sabtu … bertempat di Balai Desa Sukamaju" | nominalization "akan dilaksanakan dalam" + "bertempat di" | "Kita bahas bersama di Rapat Anggota, Sabtu 20 Desember 2026, pukul 09.00 WIB, di Balai Desa Sukamaju." |
| 7 | "Demikian surat pengantar ini kami sampaikan. Atas perhatian dan kerja sama para anggota, kami mengucapkan terima kasih." | voice.md closing-formula rule — a coop cover note to members is not surat dinas that formally requires the formula | compressed to "Terima kasih, Bapak/Ibu. Sampai ketemu di rapat." |
| 8 | "(Oh ya, kopi sisa rapat tahun lalu masih ada tiga kaleng di lemari kantor — untuk rapat Desember nanti tidak perlu belanja kopi lagi.)" | em dash inside an aside (LOW-weight tell, retyped for the akrab register); the aside itself is voice | dash replaced by "jadi"; the aside kept intact including "Oh ya" and the count of three cans |

## 5. VOICE CHECK

Re-read against the ledger: the chairman now sounds like he's talking to members ("Kami sudah…", "Kita bahas bersama"), the Perihal line and coffee aside survived intact, and every number, date, name, address and hour from the meaning ledger appears unchanged. "Kita bahas bersama" was chosen over a stiffer "Pembahasan akan dilaksanakan" precisely because the task voice is lugas dan akrab — the closest-to-author plain phrasing.

## 6. Flags / hollow-text notes

- Flag: the source has no signature block (chairman/pengurus name). None was added — do not invent a signatory. Add the cooperative's standard sign-off before actually sending if its format requires one.
- No hollow-text finding: the coffee aside anchors the note in real office life.

```
register detected: 1 Baku-formal (bureaucratic letter) · genre: surat pengantar laporan keuangan, koperasi desa → members · changed: 8 lines ·
checked: id-humanizer@v1
⚠️ hand to a native Indonesian reader before publishing.
```

# Plan Momoring's Japanese course around kana rows and published lesson counts

Mainstream apps and textbooks agree on the **order** (kana first, then basic words and grammar, then conversation or reading) but almost none publish **counts**. The only hard numbers are lesson counts from textbooks (Minna no Nihongo: **25 chapters per book**; Genki: **23 lessons** over two volumes) and a few fan-tracked or vendor figures. No source publishes a kana repetition count or review interval, so those values in the Momoring design are design choices.

## Short answer

- **Kana first, in gojūon rows of 5.** Use the row order a, ka, sa, ta, na, ha, ma, ya, ra, wa/wo/n (Wikibooks). Merge two small rows only where sources do (な+は, ま+や, per Tofugu).
- **Hiragana before katakana**, with katakana starting after hiragana is recognized. Polyglottist advises against learning both in the same week. This is an author estimate, not a study.
- **Add dakuten, then small っ, then yōon as separate lessons** after the basic 46. Wikibooks and Tofugu agree on this order.
- **Plan 26 conversation chapters** against the closest benchmark, Minna no Nihongo (25 chapters per book, one conversation per chapter, 4–6 hours per lesson per 3A Corporation). Genki's 23 lessons are a second benchmark, but its per-lesson dialogue count is unverified for Genki II.
- **Do not tie the 150 exam sets to an official JLPT count.** The JLPT publishes level descriptions only; it has not published per-level vocabulary or kanji lists since the 2010 revision.
- **Use Bunpro's lesson layout as a rough grammar pattern** (N5 first, numbered lessons of about 18–24 points) but do not copy its totals; the figures are partial tallies.
- **Label every kana timing and repetition number** you show users as a design estimate.

## Comparison table

Sources: [Wikibooks Kana](https://en.wikibooks.org/wiki/Japanese/Kana) · [Tofugu Learn Hiragana](https://www.tofugu.com/japanese/learn-hiragana/) · [Duolingo blog](https://blog.duolingo.com/learning-to-read-japanese-characters) · [duolingodata jafen252](https://www.duolingodata.com/dat/jafen252.html) · [Migaku FAQ](https://migaku.com/faq/courses) · [Satori How it works](https://satorireader.com/how-it-works) · [WaniKani level-up](https://knowledge.wanikani.com/wanikani/getting-started/level-up/) · [Bunpro grammar](https://bunpro.jp/grammar_points) · [Wikipedia JLPT](https://en.wikipedia.org/wiki/Japanese-Language_Proficiency_Test) · [Wikipedia Genki](https://en.wikipedia.org/wiki/Genki:_An_Integrated_Course_in_Elementary_Japanese) · [3A Minna](https://www.3anet.co.jp/en/minnaqa.html)

| Source | Kana order | Letters per step | Repetition / review rule | Conversation structure | Level claim | Counts |
|---|---|---|---|---|---|---|
| Wikibooks (Japanese/Kana) | a, ka, sa, ta, na, ha, ma, ya, ra, wa/wo/n; hiragana and katakana in same sequence | One row per lesson (5; wa row 3) | None published | None | None | None |
| Tofugu | Rows; な+は and ま+や combined; dakuten, then combined kana, then small っ | 5; 10 (な+は); 8 (ま+や); 3 (わをん) | "Daily reviews, even five minutes" (SRS article, author advice) | None | None | None |
| MIT OCW RES.21G-01 (2010) | Sets: a–ko, sa–to, na–ho, ma–yo, ra–n, then voiced, then C+y+V | Not stated | Review quizzes of 16–46 questions; no pass threshold | Words and phrases handout | None | None |
| Duolingo | Hiragana first; katakana "early in Section 1"; kanji later | Not stated | Not published | Lesson units | Original aim A1; tracker says A1 (2024) and B1 (Oct 2025, unverified) | 252 units (2024 fan tracker, secondhand) |
| Renshuu | Not reached | Not reached | Vocab "mastery level", no fixed interval (forum, disputed) | "Learning paths" for textbooks and JLPT (App Store, secondhand) | Says JLPT paths exist | Not found |
| Migaku | Fundamentals covers kana before Academy (FAQ, not an explicit rule) | Not stated | Cards "right before you're likely to forget"; no intervals | Academy word course | None on page | Fundamentals ~1 month at 10/day; Academy ~1,500 words, "a few hundred" grammar points, ~6 months at 10/day; kanji ~800, ~5 months (vendor FAQ) |
| Satori Reader | Not taught; kana assumed | N/A | Flashcards from read words; no algorithm given | Story library, no lesson order | None on page | 1,675+ episodes, 45+ series (vendor page) |
| WaniKani | Kana not verified (gap) | N/A | Level-up depends only on kanji | Kanji and vocab levels | 60 levels (community chart) | Level 1: 18 kanji (official). Per-level chart is community-compiled (Dec 2022); two commenters' totals differ (9,067 vs 9,099 items) |
| Bunpro | Not a kana course | N/A | Not stated | Grammar by JLPT level, "Lesson N" | Organized by JLPT N5–N1 | Partial tallies: N5 lessons 1–10 shown; N3 lessons 5–10 about 20–24 each; N2 lessons 1–6 about 18–24 each. Third-party: N5 ~60, N4 ~100 (unverified). Kanshudo: 575 total points (secondhand) |
| JLPT (Japan Foundation) | None | None | None | None | N1–N5 described by ability ("some basic Japanese" to "variety of circumstances") | No per-level vocab or kanji lists since 2010. Old 4-level counts (obsolete): ≈N5 103 kanji / 728 vocab; ≈N4 284 / 1,409; ≈N2 1,023 / 5,035; ≈N1 1,926 / 8,009 |
| Genki I/II (23 lessons) | Genki charts meant to be cut into flashcards; order not verified | N/A | Not stated | Each lesson has Dialogue and Grammar; Genki I dialogues 2–3 per lesson (RIT audio index, edition unnamed): lessons 1–12 total 29 | Not stated | 23 lessons (Vol. 1: 1–12; Vol. 2: 13–23) |
| Minna no Nihongo Shokyu I & II | Not covered | N/A | Not stated | 25 chapters per book, each with a Conversation section; 50 total | Not stated | 4–6 hours per lesson; 150 hours per book; ~1,000 words in Book I (3A) |

## Kana order and repetition

Every source uses the gojūon grid, taught in rows of 5. No source gives a repetition count before a letter is "learned," and none gives a review interval for kana. Cepeda et al. (2006) supports spacing with gaps that grow as the retention interval grows, but it does not give a kana schedule and was read only through secondary citations. The **1, 3, 7, 14, 30 day** schedule for Momoring is therefore a design choice. The 5-letters-per-lesson rule matches the row convention, and the in-lesson repeats are also a design choice.

Time estimates for kana are all **author estimates or anecdotes**. Tofugu says "a couple days, a week tops" (author claim). Polyglottist puts hiragana recognition at 3–6 weeks and comfortable reading at 2–3 months (promotional author estimate). One learner reported about 24 hours with flashcards (unverified). The Purdue dissertation on katakana found no timing result; it was a 4-week study with 31 students and gave no effect sizes.

Look-alike pairs are listed by Tofugu, Guide to Japanese and Wikibooks: ぬ/め, ね/れ, さ/き, は/ハ, シ/ツ, ソ/ン, ぢ/じ, じゃ/ぢゃ. No source measured confusion or which remedy works, so placing these pairs side by side is a choice.

## Conversation, grammar and exam counts

Minna no Nihongo is the clearest structural benchmark: 25 chapters per book and one conversation per chapter. The 50 total is confirmed, but "one dialogue per chapter" is an inference from the chapter structure, not a stated figure. Genki is 23 lessons across two volumes. Genki I dialogues are 2–3 per lesson, but this comes from a university audio index with no edition named (secondhand), and Genki II counts were not found. Momoring's 26 chapters sit just above both textbooks.

Grammar counts are the weakest area. Bunpro's N5 lessons 1–10 and N2 lessons 1–6 show a repeating pattern of about 18–24 points per lesson, but these are partial tallies. The ~60 (N5) and ~100 (N4) third-party figures from Migaku are unverified. Kanshudo's total of 575 graded grammar points is a secondhand aggregate. JLPT official pages could not be read, and no current official word or grammar count per level was found. So the "150 exam sets" number has no published anchor, and it should be framed as a product choice.

## Gaps and what to check next

- **JLPT official sites** (jlpt.jp, jlpt.or.jp): unreadable (maintenance and DNS failure). Check the current FAQ and any official grammar or vocabulary guidance.
- **Genki II dialogue counts**: not found. Check the Genki publisher's structure page or a Genki II TOC.
- **Renshuu**: not reachable (TLS error). Check its help pages for kana lessons and JLPT paths.
- **WaniKani kana assumption**: not verified. Check the official getting-started or FAQ page to see whether kana is a prerequisite.
- **Duolingo level**: the 2024 tracker (A1, 252 units) conflicts with the Oct 2025 snapshot (B1, unverified). Check the live course page before citing a level.
- **Bunpro N1 and full N2/N3 lists**: not captured. A full count needs the rest of the page.
- **Minna Shokyu II conversation topics**: 3A's PDF was not readable.
- **Kana repetition and intervals**: no source publishes them. Testing the 1/3/7/14/30-day schedule with Momoring's own users is the only way to get a real number.

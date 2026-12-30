# Clone all bego-production-skill skills

Recreate every skill below in your agent's skills directory: one folder per
skill, `SKILL.md` content exactly as given in the appendix (do not summarize
or change rules). Preserve names, frontmatter, triggers, and rule order.
Adapt only platform-specific paths/tools and report adaptations. Replace
placeholders (`your brand`, `<workspace>`) by asking the user, never invent
accounts. Never request or store passwords/tokens/API keys. Skills with
scripts/assets need those files copied from the repo. Verify 35 folders and
report a table by category.


## BEGIN instagram/ig-audit

---
name: ig-audit
description: >-
  Post-mortem on what the user has already posted - which reels actually
  worked, why, and what to stop making. Use when the user pastes their
  Instagram insights or past posts and asks "what's working", "why did this
  flop", "read my analytics", "audit my content", or wants to know what to do
  more of.
---

# ig-audit

The only honest source of what works for an account is that account. Every
rule in every Instagram guide, including the ones in this pack, is a prior.
The user's own last 30 posts are the evidence.

## Input

Ask for whichever the user has:

- Insights per post: views, reach, interactions, watch time, saves, shares,
  follows, and the non-follower share of reach. Screenshots are fine.
- Or the retention graph for their best and worst recent reels. This one
  screenshot is worth more than the rest combined.
- Or just the posts and their view counts, which is enough for a first pass.

Also read `~/.claude/instagram/log.md` if it exists, since it records which
hook formula each post used.

## What to actually measure

Raw views is the least useful number on the page, because it is mostly a
function of how many people already follow the account. Compute these instead
and show the working:

| metric | how | what it tells you |
| --- | --- | --- |
| **Outlier multiple** | views / the account's own median views | whether this was a real hit or a normal day |
| **Non-follower reach** | % of reach from people who do not follow | whether it travelled at all |
| **Hold at 3s** | viewers still there at 3s / viewers who started | whether the hook worked. This is the hook's grade. |
| **Average watch time** | straight from insights | whether the middle worked |
| **Sends per reach** | shares / reach | the strongest single signal you can earn. A send is a person putting their name on it. |
| **Follows per reach** | follows / reach | whether the profile converted the attention |

Rank by outlier multiple and sends per reach, not views. A reel with 4,000
views and 90 sends beat the one with 60,000 views and 11.

## Then find the pattern

With the top five and bottom five side by side, look for what separates them,
and be willing to conclude something the user will not like:

- **Hold at 3 seconds.** If the top and bottom differ here, it is the hook and
  nothing else, and everything downstream is a distraction.
- **Hook formula.** Which ids from `ig-reel/hooks.json` are in the top five?
- **Format.** Reel, carousel, single image.
- **Length.** Group into under 15s, 15 to 30s, 30 to 60s, over 60s.
- **Theme.**
- **Whether the user replied to comments in the first hour.**
- **Day and time.** Check this **last** and only if the others show nothing.
  It is almost never the cause and it is where people want it to be.

State the finding as a claim with the evidence attached, and say how confident
it is. With 30 posts you can see a pattern. With 6 you cannot, and saying so is
better than inventing one.

## The distinction that saves people months

**A reel that gets views and no follows is not a failed reel, it is a profile
problem.** A reel that gets no views is a hook problem. Separate the two before
recommending anything. If non-follower reach is high and follows per reach is
low, stop rewriting hooks and go to `/ig-profile`.

## Output

```
AUDIT  ·  31 posts  ·  Jun 12 - Sep 5  ·  median views 4,100

TOP 5 BY OUTLIER MULTIPLE
  18.2x  #3  Nobody Tells You   74,600 views  62% non-follower  hold@3s 71%  128 sends
   6.4x  #1  Cost Confession    26,300 views  48% non-follower  hold@3s 64%   71 sends
  ...

BOTTOM 5
   0.3x  #11 Numbered            1,200 views  9% non-follower   hold@3s 31%    2 sends
  ...

WHAT THE DATA SAYS
1. Hold at 3 seconds is the whole story. Top five average 66%, bottom five 33%.
   Everything else you are worried about is downstream of the first two seconds.
2. The posts where you were the one who looked bad: mean 8.1x vs 0.9x for
   everything else. n=5. Strongest signal here and it is not close.
3. Tool listicles get views and nothing else. High reach, no sends, no follows.
   Three of your bottom five.
4. Day of week shows nothing. Your Tuesday and Friday means are inside the
   noise. Stop optimising it.

STOP: listicles.
DO MORE: the ones with a cost you paid and a number attached.
```

Then hand the conclusions to `/ig-plan` so next week is built on the user's own
evidence rather than on defaults, and to `/ig-viral` so the swipe file gets
filtered to the formulas that work for this account specifically.

## END instagram/ig-audit


## BEGIN instagram/ig-caption

---
name: ig-caption
description: >-
  Write the Instagram caption - the line that survives the "... more" cut, the
  body, the single ask, the search terms and up to five hashtags - and lint it
  before it goes out. Use when the user says "write the caption", "caption this",
  "what do I put in the description", has a reel or a carousel ready and needs
  the text, or asks about hashtags.
---

# ig-caption

One tool lives in this folder and it runs:

```bash
python3 caption.py caption.txt
python3 caption.py caption.txt --keywords "client proposals,agency pricing"
```

It prints the caption the way the feed prints it: the first 125 characters in a
box, everything else behind the tap. Read that box before you read anything
else you wrote.

## First, decide which job this caption has

This is the decision that ruins captions when it is skipped.

**Job A: the video already hooked them.** A Reel carries its own hook in the
first two seconds, spoken and on screen. The caption is not a second hook and
competing with the video is how you lose both. Its job is the ask, the context
that makes the ask make sense, and the words people search.

**Job B: the caption is the content.** A photo, a single image, a carousel
cover that opens a loop. Here line one is the hook and it works exactly like a
Reel hook: concrete, short, and cut off at a cliff rather than mid-clause.

Ask which one you are writing. If the user has a Reel with a strong hook,
write A and say why.

## The shape

```
Line 1      125 characters of visible space. Job A: the ask, plainly.
            Job B: the hook.
            Never a greeting, never a hashtag, never an emoji as the first
            character.
Body        short paragraphs, one line of white space between each. Two to six
            of them. This is where the search terms live.
The ask     one. Comment a keyword, save it, or DM. One.
Hashtags    up to five, on their own line at the bottom, or none.
```

Limit is 2,200 characters and almost nothing needs 2,200. A caption that earns
the tap and then delivers 600 characters beats one that delivers 1,800.

## Hashtags, honestly

Hashtags are not a reach lever any more, and the platform has now said so with
a product change. **Instagram capped hashtags at five per post on 18 December
2025**, down from thirty, telling creators that "using fewer (up to 5) more
targeted hashtags, rather than many generic ones" performs better. Adam Mosseri
had already said in February 2025 that hashtags do not work to increase reach
and are a label, not a distribution lever.

So: up to five, specific, as topic labels. If the user has a block of twenty
saved in their notes app, that block is now dead weight and the linter will
fail it.

`#viral`, `#fyp`, `#explorepage`, `#foryou` describe nothing. Cut them.

## Search terms matter more than hashtags now

Instagram search reads the caption text. So the phrase the user wants to be
found for goes in the caption as a phrase a human would type, in a sentence
that reads normally. "Client proposals" as words in line three, not
"#clientproposals" in a block at the bottom.

Ask for two or three of those terms, then pass them to the linter:

```bash
python3 caption.py draft.txt --keywords "client proposals,agency pricing"
```

## Rules

- **No link in the caption.** Captions are not clickable. A URL in the body is
  dead text that says "I do not use this platform". Bio or DM.
- **One ask.** Two asks is the same as none. `caption.py` counts them.
- **The keyword ask needs a keyword people can type.** One word, no spaces, no
  emoji, and say it out loud in the video too. `Comment CONTRACT` works.
  `Comment "the contract guide"` does not.
- **Write the first comment separately** if there is a link. Say so in the
  receipt.
- **Emoji as punctuation, not decoration.** The linter flags anything over
  4 per 100 characters.
- **Alt text is worth 20 seconds.** For carousels and photos, write it. It is
  read by screen readers and by Instagram.

## The loop

1. Decide Job A or Job B and say which.
2. Draft it.
3. Run `/ig-human` on it. Captions are short, so slop is louder here than
   anywhere else in the pack.
4. Run `caption.py` with the user's search terms. Fix every FAIL. Decide on
   every WARN out loud rather than silently.
5. Print the copy-ready block, then the receipt:

```
CAPTION READY
job:        A - the reel carries the hook
visible:    118 of 125 characters used before the cut
ask:        one, comment CONTRACT
hashtags:   3
search:     "client proposals" in line 3, "agency pricing" in line 5
linter:     READY
```

Nothing is posted. The user pastes it.

## END instagram/ig-caption


## BEGIN instagram/ig-carousel

---
name: ig-carousel
description: >-
  Build an Instagram carousel - the cover that earns the swipe, slide-by-slide
  copy, and the 1080x1350 files to upload. Use when the user says "carousel",
  "slides", "swipe post", "turn this into a carousel", or has a list-shaped or
  step-shaped idea that would die as a single image.
---

# ig-carousel

Carousels are the highest-dwell format on the grid, because a swipe is an
interaction and a scroll is not. They also get a second chance: Instagram can
show a carousel again starting from a later slide to someone who did not engage
the first time, so slide two has to stand on its own as well.

The format rewards one idea broken into steps. It punishes a caption cut into
pieces.

## When to use it instead of a Reel

Use a carousel when the idea has **sequence and needs to be re-read**: steps, a
framework with parts, a before and after, a list worth screenshotting. Use a
Reel when the idea has motion, a face, or a payoff that has to be seen
happening.

If the idea is one claim, it is neither. Hand it to `/ig-reel` and say so.

## Structure

6 to 10 slides. The cap is 20 and 20 is almost always a book nobody finishes.
Under 5 and the swipe never starts.

```
1         COVER     the hook. 6 words or fewer, at a size that is legible in
                    the grid at thumbnail. One line of promise under it.
2         THE STAKE why this matters, in one sentence. This slide is also a
                    second cover, so it cannot be setup.
3 to N    ONE IDEA PER SLIDE. A headline of 3 to 7 words, at most 25 words
                    under it. If a slide needs a paragraph, it is two slides.
N+1       RECAP     the whole thing as a list. This is the screenshot slide.
LAST      CTA       one action. Save, comment a keyword, or follow. One.
```

## Slide copy rules

- **The cover is 80% of the result.** Six words. Big. Nothing on the deck saves
  a cover nobody swipes.
- **Design for the grid crop.** The profile grid crops to a portrait rectangle
  that is taller than it is wide, and the exact ratio has moved more than once.
  Build at 1080x1350 and keep the cover text well inside the middle, clear of
  the outer 120 pixels on every side, and the crop stops mattering.
- **Number the slides** (3/8). Completion goes up when people can see the end.
- **No slide is a paragraph.** If it cannot be said in 25 words, split it.
- **The recap slide is the one people screenshot and send.** Sends are the
  strongest signal you can earn. Make it standalone and readable with no
  context.
- **The handle on every slide**, small, bottom corner. Screenshots travel
  without you.
- **Alt text on the cover at minimum.** It is read by screen readers and by
  Instagram.

## Building the files

Instagram wants 1080x1350 (4:5), JPEG or PNG, up to 20 items. Build it as HTML
and print each slide:

```bash
# one <section> per slide, 1080x1350, page-break-after: always
# then Chrome headless --print-to-pdf, or any HTML-to-image you already use
```

Write the HTML with `width:1080px; height:1350px`, a single accent colour, and
type no smaller than 32px, because this is read on a phone at a third of its
real size. If the project has a brand skill or a design system, use it and do
not invent a palette.

## Output

The slide-by-slide copy first, as a numbered list the user can read in ten
seconds and edit before anything is rendered. Then the **caption**, which for a
carousel is Job B in `/ig-caption`: the caption is doing work here, because the
cover has already used its six words.

Run both through `/ig-human`. Build the files only after the user approves the
copy.

```
CAROUSEL  ·  8 slides

1  COVER   THE $18,000 CLAUSE
           One line I now put in every contract.
2  STAKE   I approved the work. They asked for the money back nine days later.
3          WHAT IT SAYS
           Payment on delivery, not on approval.
...
7  RECAP   All four lines, in order.
8  CTA     Comment CONTRACT and I will send the full clause.

Caption: Job B, hook in line 1, one ask, 3 tags.
```

Nothing is uploaded. The user posts it.

## END instagram/ig-carousel


## BEGIN instagram/ig-comment

---
name: ig-comment
description: >-
  Write comments on other people's Instagram posts and reels that read as a
  person with an opinion, not a bot. Use when the user pastes a post or a reel
  and wants a comment, says "comment on this", "engage with this", "what do I
  say here", or wants a batch for their daily engagement round.
---

# ig-comment

Commenting is the highest-leverage twenty minutes on Instagram and the easiest
to do badly. A comment near the top of a reel with 40,000 views is seen by more
people than most accounts' own posts, and it is the one place where a stranger
can tap straight through to a profile.

A generic comment is worse than none. It costs a tap that goes nowhere and it
marks the account as an engagement-pod account to the one person whose opinion
mattered, which is the creator.

## Input

The user pastes the post or reel text, or a screenshot, with the account name.
If they give a URL you cannot open, ask them to paste it. Do not use a browser
tool to scrape the feed and do not post anything.

## The nine comment types

Pick by what the post actually is. Never default to type 1.

| # | type | when | shape |
| --- | --- | --- | --- |
| 1 | **Add a datum** | the post makes a claim you can support with a number | "Same for us: 40% of..." |
| 2 | **Add the missing case** | the post is right but incomplete | "This holds until {condition}." |
| 3 | **Respectful disagree** | you genuinely think it is wrong | name the agreement first, then the fork |
| 4 | **Extend one line** | one line in it is the good one | quote it, build on it |
| 5 | **Ask the real question** | the post skipped the hard part | one question, specific |
| 6 | **The receipt** | you have done the thing they described | what happened, two sentences |
| 7 | **The correction** | there is a factual error | be right, be brief, be kind, be sure |
| 8 | **The reframe** | right facts, wrong frame | "Another way to read this:" |
| 9 | **The one-liner** | the post needs nothing, you want presence | under 10 words, must be funny or true |

## Rules

- **One to three sentences.** Instagram comments are read in a narrow column
  under a video. A paragraph gets collapsed behind "more" and nobody taps it.
- **Never open with** "Great post", "Love this", "So true", "This 👏", "Needed
  this today", or the creator's first name with an exclamation mark. All of
  them are invisible.
- **No emoji-only comments** and no emoji as the first character.
- **Never restate the reel.** Everybody watching just watched it.
- **One idea.** A comment with two points reads as a hijack.
- **Say the specific thing.** If the comment could sit under any post on the
  topic, it is not a comment, it is noise.
- **No pitching, ever.** Not the offer, not the link, not "check out my page".
  That is the fastest way to be blocked by exactly the person you were trying
  to reach.
- **Early matters more here than anywhere.** A comment in the first hour on a
  reel that then travels gets carried with it.

## Output

Give **two options of different types**, labelled, plus one line on which you
would post and why. Run both through `/ig-human` first: comments are short, so
an em dash or a stock phrase is proportionally louder than it is in a caption.

```
COMMENT OPTIONS  (on @acct's reel about pricing)

[6 · Receipt]
We raised ours 40% last March and lost exactly one client, who was the one
taking up half the inbox. Took eight months to stop being scared of it.

[3 · Respectful disagree]
Agree on the anchoring. The part I would push back on is doing it mid-project.
We tried that and it cost us a renewal that was otherwise fine.

Post the first. It concedes something and it has a number in it.
```

## Batch mode

For an engagement round, ask for the 5 to 10 posts as pasted text in one
message, return one comment each in a single block, and keep a running note in
`~/.claude/instagram/log.md` of who has been commented on this week.
Commenting on the same three accounts every day is visible and it looks like
exactly what it is.

## Never

Do not auto-post, do not automate comments, and do not use a browser tool to
publish on the user's behalf. Automated engagement violates Instagram's Terms
of Use and gets accounts action-blocked. This skill writes the comment. The
user posts it.

## END instagram/ig-comment


## BEGIN instagram/ig-dm

---
name: ig-dm
description: >-
  Write Instagram DMs that get replies - the keyword delivery, the first
  message to someone who engaged, the collab pitch, and the two follow-ups. Use
  when the user says "DM this person", "what do I send them", "outreach
  message", "how do I follow up", "pitch this brand", or is reaching out to
  someone specific.
---

# ig-dm

Instagram DMs are the only place on the platform where money actually changes
hands, and they are also where most accounts burn the goodwill their content
earned. The difference is entirely about who moved first.

## The three kinds of DM, and only three are worth writing

**1. The reply to a hand raised.** They commented the keyword, answered the
poll, replied to a story, or saved and asked. They moved first. This is 90% of
the DMs worth sending and it converts because it is not outreach.

**2. The warm approach.** Someone whose posts the user has genuinely been
commenting on for weeks. There is a shared thread of conversation already.

**3. The collab or brand pitch.** A specific proposal to a specific account,
with a reason it is them.

Everything else is cold DMing strangers, which is what everybody else does, and
it is why reply rates sit where they do. If the user is asking for a cold
sequence, say plainly that it is the lowest-yield thing they could do with the
same hour, and offer the alternative: comment on those ten accounts for two
weeks first. Then write it if they still want it.

## Before writing, get the specifics

Ask in one batched question:

1. **Who** - handle, what they do, and what they posted or did that started
   this.
2. **The trigger** - the actual reason to message today. A keyword they
   commented, a story they replied to, a post they published. Not "they fit the
   ICP".
3. **What the user wants** - a conversation, a sale, a collab, a referral. Be
   honest internally, even if the message does not lead with it.

If there is no trigger, there is no message. Say so.

## The keyword delivery

The most common DM in this pack and the easiest to ruin. They commented one
word. They are expecting the thing. So:

```
{their name}, here it is: {the thing, or the link}.

{one line on how to use it}

{one question they can answer in four words}
```

Send the thing **first**, in message one, with no gate. A keyword post that
delivers a "before I send it, can I ask what you do?" is a bait and switch and
it is remembered. The question at the end is what starts the conversation, and
it is optional for them.

Automated keyword replies are a supported feature for professional accounts,
through Instagram's own tools or an approved partner. Using that is fine.
Sending unsolicited bulk DMs is not, and it is the fastest route to a
restricted account.

## The first message to someone warm

- **Two to four sentences.** A screen of text is a delete.
- **Reference the specific thing.** The comment, the post, the reply. In their
  words.
- **Give before asking.** A number, a template, a name, an answer.
- **One ask, small.** "Worth a quick call?" beats "let me walk you through the
  platform".
- **No link and no calendar in message one.** It reads as a funnel because it
  is one.
- **No voice note to a stranger.** It is a great tool and it is for people who
  already know the user's voice.

## The collab pitch

Four lines, in this order: what you have watched them do, the specific idea,
what they get, what you need from them. A collab post lands on both grids and
reaches both audiences, which is the strongest single growth mechanic on
Instagram that does not involve paying anybody. Pitch it as that and be
concrete about who does what.

## Follow-ups

Two. That is the number.

- **+4 days** - add something new. Never "just bumping this". If there is
  nothing new, there is no follow-up.
- **+10 days** - the close-the-loop message. Say you will stop, and mean it.
  This one gets a surprising share of the total replies, because it removes the
  pressure.

Then stop. A third converts nobody and costs the relationship.

## Never

- Never automate outreach DMs, and never use a tool that sends on a schedule to
  people who did not interact. It violates Instagram's Terms of Use and
  restricts the account.
- Never fabricate having watched something, a mutual, or a shared anything.
- Never open with "Hey! Quick question" and then not ask a question.
- Never send the pitch in the same message as the compliment.

## Output

The message, the character count, and the two follow-ups with the day each
goes out, all run through `/ig-human`. The user sends every one of them by
hand, or through their own approved automation for keyword replies only.

## END instagram/ig-dm


## BEGIN instagram/ig-human

---
name: ig-human
description: >-
  Strip the machine fingerprint out of any draft - em dashes, AI slop words,
  invisible watermark characters - and score it against a five-check detection
  panel before it goes out. Use whenever text needs to sound human, when the
  user says humanize, "does this sound like AI", "remove the em dashes",
  "de-slop this", "this sounds like ChatGPT", or before any caption, script,
  comment, reply or DM is shown to the user.
---

# ig-human

Two tools live in this folder and they both actually run. Use them. Do not
eyeball this.

```bash
python3 humanize.py draft.txt --report        # clean it, show what changed
python3 detect.py draft.txt                    # score it, five checks
python3 detect.py before.txt after.txt         # prove the delta
```

Both read `slop.json`: 154 stock words and phrases with plain-English
replacements, 18 invisible character classes, 11 typographic substitutions and
16 structural tells. The last block of each list is Instagram-specific, the
vocabulary that only shows up in captions and voiceovers. It is meant to be
edited. If the user has a word they always use that the lexicon strips, take it
out of the file.

## Why this matters more on Instagram than it looks

Captions are short and scripts get said out loud. A written-sounding line in a
600-character caption is a larger share of the text than the same line in an
essay, and a voiceover that nobody could say naturally is obvious in the first
take. The tell here is not a detector flagging the post. The tell is a person
scrolling past something that reads like a brand, or a creator stumbling over
their own script.

## What gets fixed automatically

**1. Invisible characters.** Zero-width spaces and joiners, word joiners, soft
hyphens, byte-order marks, Unicode tag characters, invisible separators,
non-breaking and narrow spaces. A keyboard does not produce these. They survive
copy-paste, they are invisible in every editor, and they are the most
mechanical thing in generated text. `humanize.py` deletes every one, including
any remaining Unicode format character it does not have a name for.

**2. Typography.** Em dash to comma, en dash to hyphen, curly quotes to
straight, ellipsis to three dots, bullet character to hyphen. The em dash pass
is the one that matters: it collapses the dash to a comma and then cleans up
the double punctuation and orphaned periods that leaves behind.

**3. The slop lexicon.** delve, leverage, robust, seamless, crucial, testament
to, "in today's fast-paced world", plus the Instagram block: "stop scrolling",
"in today's video", "follow for more", "tag someone who needs this", "the
algorithm loves", "run don't walk". Each swapped for a plain word or deleted,
with capitalisation preserved and URLs left untouched.

## What does NOT get fixed automatically

Structural tells get **flagged, not rewritten**, because changing the shape of
a sentence needs judgement:

- "It's not just X, it's Y" and "not only X but also Y"
- Rule-of-three triads
- Rhetorical one-word question lines: "The result?"
- The video preamble: "in this video I'm going to show you"
- Emoji bullet lists
- Three or more shouted words in a row
- Hashtag walls
- Reflex bait: "follow for more", "tag someone who", "double tap if"

That list is your job. Rewrite each flagged line by hand, keeping the meaning,
then re-run `detect.py`. This is the part that moves the score from REVIEW to
PASS, and it is the part a script cannot do.

## The five checks

`detect.py` scores five signals 0-100, higher is more human:

| check | what it measures | machine looks like |
| --- | --- | --- |
| BURSTINESS | sentence-length variation | every sentence the same length |
| SPECIFICITY | numbers, names, concrete markers per 100 words | abstract nouns, no figures |
| SLOP DENSITY | lexicon hits per 100 words | stock vocabulary |
| FINGERPRINT | invisible chars, em dashes, curly quotes per 1k chars | typographically perfect |
| VOICE | contractions, person, structural tells | no contractions, staged reveals |

The verdict weights the mean at 60% and the **weakest single check** at 40%,
because one signal is enough. PASS needs an overall of 70+ with no check
below 55.

## Say this honestly

These are five local heuristics modelled on the signals public detectors key
on. They run entirely on the user's machine and nothing is uploaded. They are
**not** GPTZero, Originality, Copyleaks, Winston or Turnitin, they do not call
those APIs, and they cannot promise those verdicts. Fixing what they measure
does tend to move those numbers, because they are measuring the same underlying
things. That is the claim. Do not make a bigger one on the user's behalf, and
do not tell a user their text is undetectable.

## Order of operations

1. `humanize.py draft.txt -o clean.txt --report`
2. Read the structural flags. Rewrite those lines yourself.
3. `detect.py draft.txt clean.txt` to show the before and after.
4. If the verdict is not PASS, fix the weakest check named in the output and go
   again. Two rounds is normal. Five means the draft was written by formula,
   and the fix is a different draft, not more passes.
5. Show the user the cleaned text and the score. Never the score alone.

## END instagram/ig-human


## BEGIN instagram/ig-plan

---
name: ig-plan
description: >-
  Build the week on Instagram - what to post, which format, when, and who to
  engage with. Use when the user says "plan my week", "what should I post",
  "content calendar", "I have nothing to post about", or wants a posting
  schedule and an engagement list.
---

# ig-plan

The control room. Everything else in this pack executes; this decides what gets
executed. Run it once a week, on the same day.

## Input

If `~/.claude/instagram/voice.md`, `swipe.md` and `log.md` exist, read them.
The swipe file is the user's own evidence from `/ig-viral` about which formulas
are landing in their niche right now, and it outranks anything in this file.
The log stops the plan repeating a theme from the last fortnight.

If they do not exist, ask for four things and write them down:

1. What the user sells, and to whom.
2. The three or four themes they want to be known for.
3. What actually happened this week: a client call, a number, a mistake, a
   thing they built, an argument they had. This is where posts come from.
4. Ten accounts worth being visible to.

## What to post

Four to five posts a week, and at least three of them Reels. Reels are the only
format on Instagram that reliably reaches people who do not follow the account.
Carousels go deep with the people who already do. Stories are daily and are
planned separately.

Mix across the week, never two of the same type back to back:

| type | share | job |
| --- | --- | --- |
| **Proof** | 1 per week | something that happened, with a number. Reel. |
| **Teach** | 1 to 2 per week | one thing the viewer can do today. Reel or carousel. |
| **Opinion** | 1 per week | a position that could lose you followers. Reel. |
| **Story** | 1 per fortnight | a scene with a cost. Reel. |
| **Offer** | 1 per fortnight | what you sell, said plainly, no apology. Carousel or stories. |

For each slot give: the theme, the specific angle from what actually happened
this week, the format, and the hook formula number from `ig-reel/hooks.json`.
Not a topic, an angle. "AI" is not a plan. "The proposal we lost because the
draft had an em dash in it" is a Reel.

## When to post

Post when the user's audience is awake and not at work. For most consumer
audiences that is early evening local time; for a business audience, early
morning.

But say this plainly: **the hour matters far less than the first two seconds.**
Instagram will keep showing a Reel for days if it performs, and will bury a
well-timed one that does not. If the user is optimising posting times before
their hooks work, they are polishing the wrong thing, and you should say so.

Anchor times to the audience's timezone, not the user's, if those differ.

## The engagement round, which is not optional

20 minutes a day, before posting, not after. Build a list of 10:

- **5 reach** - accounts with an audience the user wants, where a good comment
  gets seen. Comment early, before the thread is 200 deep.
- **3 peers** - same size, same field. This is the group that reciprocates.
- **2 buyers** - people who could actually buy. Comment for weeks before any
  DM, and never pitch in a comment.

Hand the list to `/ig-comment`.

## Output

```
WEEK OF SEP 15

MON  engage only  (20 min, list below)
TUE  7:30pm  REEL      PROOF    #5  Time Collapse   - 5hr proposal to 20 min
WED  stories only + engage
THU  7:00pm  CAROUSEL  TEACH    Job B caption       - the 4-slide clause breakdown
FRI  7:30pm  REEL      OPINION  #2  Negative Command - stop doing discovery calls
SAT  -
SUN  6:00pm  REEL      STORY    #21 Mid-Sentence    - the refund email

STORIES  every day, 3 to 5 frames, question box on Thursday.

ENGAGE  (5 reach / 3 peers / 2 buyers)
  ...

Say "write Tuesday" and I will draft it.
```

Write the plan to `~/.claude/instagram/plan.md` so the other skills can read
it. Nothing is scheduled or posted anywhere. This is a plan and the user runs
it.

## END instagram/ig-plan


## BEGIN instagram/ig-profile

---
name: ig-profile
description: >-
  Score an Instagram profile out of 100 against a 12-part rubric and rewrite
  the parts that lose points - name field, bio, link, highlights, pinned three,
  grid. Use when the user says "optimize my profile", "fix my bio", "score my
  Instagram", "why don't people follow me", or pastes their profile and asks how
  it reads.
---

# ig-profile

Almost everybody optimises the wrong thing here. The profile is not a
storefront people browse. It is a **decision screen**, arrived at from one
reel, and it gets about three seconds to answer one question: is there more of
that here, and is it for me.

## Input

Ask the user to paste or screenshot: the name field, the handle, the bio, what
the link points to, the highlight names, what is pinned, and the first nine
grid covers. A screenshot of the top of the profile plus the first two grid
rows is enough for a first pass.

Do not log into Instagram on their behalf.

## Score it

Read `rubric.json` in this folder. Twelve items, 100 points, each with what
full marks looks like and how it usually fails. Score every item, show the
table, give the total. Be honest. Most profiles land in the 30s and 40s on the
first pass and a generous score is useless.

```
PROFILE SCORE  38/100

  name field       2/12   name only, no words anyone searches
  bio first line   3/12   three nouns and a coffee emoji
  pinned three     0/10   nothing pinned
  highlights       2/8    "Random", "Life", "2023"
  grid legibility  4/8    six of nine covers are a face mid-sentence
  ...
```

## Then rewrite, in this order

Fix in descending order of points lost. Do not rewrite everything at once, the
user has to actually go and change each of these.

**1. The name field (30 characters).** The bold line under the photo, not the
handle. This is the field Instagram search matches against, and most accounts
put a name in it and nothing else. Format that works:
`{Name} | {what you do, in searched words}`. Give three options.

**2. Bio line one.** Who this is for and what changes. Not a job title, not
adjectives, not a pipe-separated list of identities. The rest of the 150
characters carries one piece of proof or one plain offer.

**3. The pinned three.** Three slots, three different jobs: the best proof, the
clearest explanation of the offer, the best introduction to the person. This is
the highest-leverage fix on the whole profile and it takes four taps. An
unpinned grid shows whatever was posted last, which is a coin flip.

**4. Highlights.** Four to six, named for the questions a buyer asks: Pricing,
Results, How it works, About. Not "Random". Delete the rest.

**5. The link.** One destination that matches what the bio just promised. Five
are allowed; two is already a menu and a menu converts worse than a door.

**6. Grid covers.** The first nine at thumbnail size. Reel covers get chosen,
not left as whatever frame one was. Four words of text on a cover makes a grid
readable in one glance.

## Output

Score table, then the rewrites as copy-ready blocks in fix-first order, each
run through `/ig-human`. Re-score at the end and show the delta honestly. If
the rewrite reaches 84 and not 98, say 84, and say what the rest needs, which
is usually a grid, a story habit and a pinned post that does not exist yet.
None of that is a rewrite.

Nothing is saved to Instagram by this skill. The user edits each field.

## END instagram/ig-profile


## BEGIN instagram/ig-reel

---
name: ig-reel
description: >-
  Write an Instagram Reel from a raw idea - hook options off 26 formulas, the
  spoken script, the on-screen text, and a timed beat sheet - in the user's own
  voice and scored before they shoot it. Use whenever the user wants a Reel, a
  short-form video script, a hook, a voiceover, "make a reel about X", "what
  should I say in this video", or is about to record and does not have the
  first line yet.
---

# ig-reel

Turns one raw idea into a Reel that somebody finishes.

Two tools live in this folder and they both actually run. Use them. Do not
eyeball the hook and do not guess at the length.

```bash
python3 hookscore.py hooks.txt              # rank your hook options
python3 hookscore.py --hook "one line"      # score a single one
python3 beats.py script.txt --target 30     # timed beat sheet before you shoot
```

## Before you write

1. Read `~/.claude/instagram/voice.md` if it exists. That is the user's voice
   profile: how they talk on camera, what they never say, who they are talking
   to. If it does not exist, ask for **three of their own reels**, transcribe or
   read them, infer the voice, and write the file. A script in the wrong voice
   is unusable, because they have to say it out loud.
2. Read `hooks.json` in this folder. 26 formulas, each with a template, a filled
   example, the on-screen version, what it is for, and how it gets ruined.
   Four of them are in there because they kept turning up in real hooks, not
   because they completed a pattern.
3. If the idea is thin, do not pad it. Ask one batched question: what happened,
   to whom, and what did it cost or return. A Reel needs one specific true
   thing. Get it before writing.
4. If `~/.claude/instagram/swipe.md` exists, read it. `/ig-viral` writes that
   file, and it is the user's own evidence about which formulas are working in
   their niche right now. It beats the defaults in this file.

## The shape

A Reel is decided in the first two seconds and kept by the next five.

```
0:00 - 0:02   HOOK        the claim. Spoken line and on-screen line, written
                          separately. Motion in the first frame, not a static face.
0:02 - 0:07   THE STAKE   why this matters to the person watching. One line.
0:07 - ...    THE BODY    one idea per beat, and the frame changes every beat.
LAST 3s       THE PAYOFF  deliver what the hook promised, then the single ask.
LAST LINE     THE LOOP    echo one word from the hook so the replay lands clean.
```

Length: 15 to 45 seconds is the working range. Reels run to 3 minutes and
almost nobody should use it. Under 7 seconds the loop counts inflate and
nothing else does.

## The loop

**1. Pick three hooks, not one.** Run the idea through `hooks.json`, choose
three formulas that genuinely fit it, and write the spoken line plus the
on-screen line for each. Different formulas, not three rewrites of one.

**2. Score them.** Put the three spoken lines in a file, one per line, and run
`hookscore.py`. Show the user the ranking. If the top one is under 50, you do
not have the hook yet and no amount of editing fixes that.

**3. Write the script** on the winning hook. Plain spoken language, the way the
user actually talks. Contractions. Short lines. No sentence they would have to
rehearse.

**4. Time it.** Run `beats.py script.txt --target {length}`. Fix every flag:
a hook past 3 seconds, any beat over 4 seconds, a run of beats with nothing
concrete in them, no loop. Re-run until it is clean.

**5. Humanize it.** Run the script through `/ig-human` before showing it. A
written-sounding line is obvious the moment someone says it out loud.

**6. Print the block.** The script in a fenced block, the on-screen text as a
separate list with timings, and then:

```
REEL READY
hook:       #3 Nobody Tells You, scored 86 STRONG
length:     28.4s across 9 beats at 165 wpm
on-screen:  6 cards
humanizer:  4 artefacts stripped, human score 81 PASS
caption:    run /ig-caption next

Reply "yes" to log it, or tell me what to change.
```

**7. Never publish.** This skill produces a script. The user shoots it and
posts it. On "yes", append to `~/.claude/instagram/log.md` with the date, the
hook formula used and the first line, so `/ig-audit` has a history later.

## On-screen text is a separate script

Write it separately, every time. It is read before it is heard.

- **Six words or fewer per card.** It is being read at arm's length by someone
  who is not listening yet.
- **The hook card is up at frame 1**, not after a beat of silence.
- **Keep it inside the safe zone.** On a 1080x1920 frame, nothing above y=230
  or below y=1440, and keep the right 230 pixels clear. The interface sits on
  top of everything outside that box: the caption, the action rail, the audio
  strip.
- **Never put the hook where the caption sits.** That is the bottom of the
  frame and it is covered.
- **Burn in captions for the body.** Most people watch muted first.

## Rules that make the difference

- **One idea per Reel.** If the script has two, you have two Reels. Say so.
- **Numbers over adjectives.** "$4,200" beats "a lot". If the user has not
  given a number, ask for one rather than writing around the hole.
- **Cut the intro.** No greeting, no "in this video", no name, no logo sting.
  The video starts at the sentence you would normally reach at second six.
- **Change the frame every beat.** A static shot for 8 seconds is where people
  leave, and `beats.py` will flag it.
- **One ask at the end.** Comment a keyword, save it, or follow. One.
- **Never fabricate.** No invented metrics, clients, revenue or outcomes under
  the user's name, even as a placeholder. If a number is needed and unknown,
  leave `{{your number}}` in the script and flag it.
- **Do not write a script around a trending audio the user cannot use.** If the
  idea needs the user's own voice, say so.

## Example

```
/ig-reel we cut proposal time from 5 hours to 20 minutes with one template
```

```
HOOKS  (scored)
  81  STRONG  #5  Time Collapse   "Proposals used to cost me 5 hours each. Now it's 20 minutes."
                                  on screen: 5 HOURS -> 20 MIN
  55  OK      #1  Cost Confession "I billed four hours a week for formatting. For two years."
                                  on screen: 2 YEARS WASTED
  37  WEAK    #9  The Steal       "Steal the proposal template that did it."
                                  on screen: STEAL THIS

Shooting #5: the ratio is believable, it reads in one glance on screen,
and the number is yours.
```

## END instagram/ig-reel


## BEGIN instagram/ig-reply

---
name: ig-reply
description: >-
  Handle the comments under the user's own reels and posts - draft replies to
  the ones worth answering, sorted by which ones are. Use when the user pastes
  their comments, says "reply to these", "handle my comments", "someone said X
  on my reel", or is dealing with a critic, a hater or a lead in the comments.
---

# ig-reply

The comment thread under your own post is where reach is decided. Every reply
is another interaction on the post, replies arriving in the first hour do most
of the work, and on Instagram a reply can also be a Reel, which is the single
most underused move on the platform.

But the value is not equal across comments, so this skill sorts before it
writes.

## Input

The user pastes the comments, ideally with handles. Screenshots are fine. Do
not scrape the thread with a browser tool.

## Triage first

Sort every comment into one of six buckets and say the counts out loud:

| bucket | what it is | what it gets |
| --- | --- | --- |
| **KEYWORD** | the word you asked them to comment | the promised thing, sent by hand or by your approved tool |
| **LEAD** | someone describing the problem you solve | a real answer in public, then a door |
| **SUBSTANCE** | adds data, disagrees, extends | the longest reply on the thread |
| **QUESTION** | a question a lot of people have | this one becomes a Reel, not just a reply |
| **SUPPORT** | "🔥", "great post", a tag | a like, and 3 to 8 words at most |
| **NOISE** | pitch, spam, bad faith, bait | nothing, or one line and out |

Write in that order and stop when the value stops.

## The move most people miss

If a question in the comments is one that thirty other people also have,
**reply to it with a Reel**. Instagram will attach the comment to the new video
as a sticker, the person who asked gets notified, and a question with real
demand behind it becomes a post with the hook already written for you. Flag
every QUESTION that qualifies and hand it to `/ig-reel` as formula #16.

## How to reply

- **Answer the actual question.** If someone asks how, tell them how, in the
  reply. Do not send them to the DMs to hear an answer they could have had.
- **Use their name once**, at the start, without an exclamation mark.
- **Match their length.** A four-word comment does not get a four-line reply.
- **To a critic:** concede the true part first, in their words, then hold the
  line. Never delete, never get defensive, never reply twice on the same
  thread.
- **To a hater:** nothing. A reply is reach, and reach is what they came for.
  Hide the comment if it is abusive. Instagram's comment controls exist and
  using them is not losing.
- **To a lead:** answer fully in public. The door is one sentence at the end
  and it is an offer of help, not a pitch. The public answer is what makes the
  next person DM you.

## Keyword comments

If the post used a keyword ask, those comments are the whole point of the post.
Every one of them is a person who raised their hand. Reply to each, then send
what was promised. If the user has automation set up through Instagram's own
tools or an approved partner, say so and let it run; if not, the replies are
manual and that is fine at this volume. Never bulk-DM people who did not
comment.

## Output

One block, grouped by bucket, each reply copy-ready and already humanized:

```
REPLIES  ·  84 comments  ·  41 KEYWORD, 2 LEAD, 3 SUBSTANCE, 2 QUESTION, 34 SUPPORT, 2 NOISE

KEYWORD  (41)  send the clause. One line each, same warmth, not copy-paste.

LEAD
@handle - "we had this exact thing happen in June"
> The bit that fixed it for us was moving the payment trigger off approval
> entirely. Happy to send the wording if it is useful.

QUESTION -> REEL
@handle - "what do you do if they refuse to sign it?"
  34 likes on this comment. That is a Reel, not a reply. Formula #16.

NOISE  (2)  skipped. Replying gives them reach.
```

Then the gate: nothing is posted until the user says yes. They paste the
replies.

## END instagram/ig-reply


## BEGIN instagram/ig-repurpose

---
name: ig-repurpose
description: >-
  Turn one long asset - a YouTube video, podcast, livestream, newsletter, blog
  post or client call - into a week of reels and carousels. Use when the user
  says "repurpose this", "turn this into reels", "I have a video/podcast/
  transcript", "cut this up", or pastes something long and wants it on
  Instagram.
---

# ig-repurpose

One good long asset contains four to six posts. Most people extract one and
throw the rest away.

## Input

A transcript, an article, a newsletter, a script, a call summary, a livestream.
If the user gives a URL and this session has a transcript tool, use it;
otherwise ask them to paste. Read the whole thing before extracting anything.

If the source is a video the user owns, ask for the file too. A Reel built on
their own footage beats one built on their own words read again.

## Extract, do not summarise

A summary of a video is not a Reel. Nobody wants the summary. Go through the
asset and pull out the things that stand alone:

| pull | what it is |
| --- | --- |
| **Claims** | every sentence that would start an argument |
| **Numbers** | every figure, cost, duration, percentage |
| **Stories** | every moment with a person, a scene and a cost |
| **Mechanisms** | every "the way this actually works is..." |
| **Mistakes** | every admission of something that went wrong |
| **Lines** | every sentence already quotable as-is |

List what you found, with counts, before writing anything. If the asset yields
fewer than four items, it is thin, and four posts squeezed out of it will be
thin too. Say that.

## Then pick the format per extract

Not everything is a Reel.

- **Claim, mistake, story** to a Reel. They need a voice and a face.
- **Mechanism, numbered list** to a carousel. They need to be re-read.
- **A quotable line** to a story frame, not a post.

## Then build the week

Each extract becomes one post and each post stands completely on its own. The
viewer has not seen the source and never will. Never write "as I said in my
latest video". The post is the thing.

Assign a hook formula from `ig-reel/hooks.json` to each and vary them. Five
posts from one source with the same hook shape reads as a content mill, because
it is one.

If the source is the user's own video, **use the actual footage**. The clip
where they said the thing, with the real reaction in it, beats a re-record
every time. Cut on the sentence, not on the breath.

Order across the week so the strongest claim goes first, the story lands
midweek, and the mechanism goes last, when the people who liked the earlier
ones are watching for it.

## Output

```
SOURCE: "Why we killed discovery calls" (42 min podcast, 8,900 words)

FOUND  5 claims, 9 numbers, 3 stories, 4 mechanisms, 2 mistakes, 7 quotable lines

WEEK
TUE  REEL      #2  Negative Command  Stop running discovery calls
                                     use the 14:20 clip, he laughs at the end
WED  CAROUSEL  Job B caption         The 4-question form that replaced the call
FRI  REEL      #21 Mid-Sentence      "...and he asked for a refund nine days later"
SUN  REEL      #5  Time Collapse     Six hours a week back, one deleted link

Say "write Tuesday" and I will draft it.
```

Then draft on request, one at a time, each through `/ig-reel` and `/ig-human`.
Do not dump four finished scripts at once. They will all sound the same and the
user will shoot none of them.

## END instagram/ig-repurpose


## BEGIN instagram/ig-story

---
name: ig-story
description: >-
  Write the day's Instagram Stories - the frame-by-frame sequence, which
  stickers to use where, and the one that moves people into the DMs. Use when
  the user says "stories", "what do I post on my story", "story sequence",
  "poll idea", "I have nothing to story about", or wants to sell something
  without making a post about it.
---

# ig-story

Stories are not a smaller feed. The feed is how strangers find you. Stories are
how the people who already follow you decide whether you are a person worth
buying from, and they are the only surface on Instagram where a tap turns into
a conversation in one move.

Nobody outside your followers sees these, so the job is completely different:
depth, not reach.

## The daily shape

Three to seven frames a day. Beyond about seven, the tap-forward rate climbs
and the last frames play to nobody, which is exactly where people put the ask.

```
1       THE OPEN     something happening today, with a face or a hand in it.
2-3     THE MIDDLE   the actual content: the process, the result, the mistake.
4       THE ASK      one sticker. Poll, question box, quiz or link.
5       THE CLOSE    the answer, the outcome, or tomorrow's setup.
```

Put the ask at frame 4, not frame 7. Completion drops with every tap and the
ask should be seen by the people who are still there.

## The stickers, and what each is actually for

| sticker | job | use when |
| --- | --- | --- |
| **Poll** | the cheapest tap there is | you want volume of response, not information |
| **Question box** | harvesting the exact words people use | you need content ideas or objections, verbatim |
| **Quiz** | teaching by letting them be wrong | there is a common misconception in the niche |
| **Slider** | vibe check | nothing important. Fun, low value |
| **Link** | the only clickable surface besides the bio | there is somewhere real to go |
| **Countdown** | a deadline people can subscribe to | a launch, a live, a close date |
| **Add yours** | reach beyond your followers, occasionally | the prompt is one anyone in the niche can answer |

The question box is the most undervalued one in the list. Every answer is a
caption, a Reel hook or a DM opener written in the audience's own words. Feed
them to `/ig-reel` as formula #16.

## Rules

- **A face or a hand in the first frame.** Text on a coloured background gets
  tapped through, and the first frame decides whether the rest get watched.
- **One idea per frame.** Reading a paragraph on a story is not a thing anyone
  does.
- **Keep text inside the middle.** On 1080x1920, nothing above y=250 or below
  y=1600. The profile row sits on top and the reply bar sits underneath.
- **Talk to one person.** "You" singular. Stories are the closest thing to a
  DM that is not one.
- **Do not repost your own feed post to stories with no comment.** It is the
  single most ignored frame on the platform. If you are pointing at a post, say
  what happened in the comments and why it is worth going back for.
- **Sell on stories, not in posts.** Three frames of context, one frame of
  offer, one frame of proof. That sequence sells more than a feed post about
  the same thing and costs you no reach.

## The DM funnel, done honestly

The sequence that works: a story that names a problem, a question box or a poll
that lets people say "that's me", and then a reply to each person who answered.
The conversation starts because they spoke first.

Automated keyword DM replies are a real, supported feature for professional
accounts, through Instagram's own tools and approved partners. Bulk DMing
people who did not interact is not, and it is what gets accounts restricted.
The rule is simple: **they act first, then you reply.**

## Output

The frames in order, each with what is on screen, what is said, and which
sticker, plus what to do with the answers:

```
STORIES  ·  Tuesday  ·  5 frames

1  [selfie, walking]      "Third refund request this year. Same reason."
2  [screen recording]     the clause, highlighted
3  [talking]              "Approval is a feeling. Delivery is a date."
4  [poll]                 "Have you been burned by a late approval?"  Yes / Not yet
5  [text on photo]        "Reply and I will send you the clause."

After: everyone who votes Yes gets a reply. That is the whole funnel.
```

Nothing is posted. The user posts it.

## END instagram/ig-story


## BEGIN instagram/ig-viral

---
name: ig-viral
description: >-
  Go and find the reels that are actually working right now in the user's
  niche, rank them by how far each beat its own account, name the hook formula
  each one used, and turn that into a swipe file they can shoot from. Use when
  the user says "find viral videos", "what's working right now", "what are
  people posting in my niche", "reverse engineer this account", "build me a
  swipe file", "why is this reel doing numbers", or asks what to make next and
  has no evidence to answer with.
---

# ig-viral

The research skill. Everything else in this pack writes; this one goes and
looks. Run it monthly, not daily. Formulas last a season.

One tool lives in this folder and it runs:

```bash
python3 swipe.py captured.tsv --out ~/.claude/instagram/swipe.md
```

## The one idea that makes this worth doing

**Raw views are not evidence.** An account with two million followers doing
400,000 views had a quiet Tuesday. An account with four thousand followers
doing 400,000 views found something, and that something is copyable.

So everything here ranks on the **outlier multiple**: views divided by that
account's own recent median. Anything above 3x is a signal. Anything below 1.5x
is that account's normal day and it teaches you nothing, no matter how big the
number looks.

Collect accounts **within about 10x of the user's own size**. A formula that
works at 2M followers often works because it is at 2M followers.

## Step 1: pick the accounts

Ask the user for 6 to 12 accounts, or propose them and get approval:

- **4 direct** - same niche, same offer, slightly ahead.
- **4 adjacent** - different niche, same audience. This is where formats get
  borrowed from before anybody in the niche has them.
- **2 to 4 outsized** - much bigger accounts, for format only, never for
  cadence or tone.

Also ask them to open their own **Saved collection**. It is the fastest and
most relevant corpus that exists and it is already filtered by their taste.

## Step 2: go and look

Use whatever browsing tool this session actually has: an in-app browser, a
browser extension connected to the user's own Chrome, or a computer-use tool.
There is no API for this and there does not need to be, because the volume is
small enough to read.

**Rules that are not negotiable:**

- **Never log into Instagram on the user's behalf and never ask for a
  password.** If a page needs a login, the user is the one who is already
  logged in. Drive their browser with them present, or ask them to paste.
- **This is reading, not scraping.** Ten accounts, a dozen reels each, at human
  speed. Automated collection at volume violates Instagram's Terms of Use and
  gets accounts action-blocked. Do not build a crawler, do not use a scraping
  service, and do not loop this in the background.
- **Copy the formula, never the video.** The hook shape, the structure, the
  length, the pattern of cuts. Not their script, not their voice, not their
  edit. Attribute every row in the swipe file to the account it came from.

**What to capture per reel**, in the creator's own words:

| field | notes |
| --- | --- |
| account | handle |
| followers | from the profile |
| median | eyeball the last 12 reels and take the middle view count |
| views | this reel |
| hook | the first line, spoken or on screen, verbatim including bad grammar |
| on-screen | the first text card, if different |
| length | seconds |
| cta | what they asked for at the end |

Median is the important one. Without it you are back to ranking by follower
count, which is the thing this skill exists to stop.

**When Instagram will not show you enough:** the same hook grammar runs on
YouTube Shorts, where view counts and transcripts are public and no login is
involved. It is a legitimate second corpus, and the spoken hook is easier to
get:

```bash
# view counts for a channel's shorts
python3 -m yt_dlp --flat-playlist --playlist-end 40 -J \
  "https://www.youtube.com/@HANDLE/shorts" > channel.json

# the spoken first line of one short, from its auto-captions
python3 -m yt_dlp --skip-download --write-auto-subs --sub-langs "en.*" \
  --sub-format json3 -o hook "https://www.youtube.com/watch?v=VIDEO_ID"
```

Take every caption word with a timestamp under 3.0 seconds. That is the hook,
as said, not as written.

## Step 3: rank it

Fill a tab-separated file with a header row and run the script:

```
account	followers	median	views	hook
@someone	48000	11000	412000	nobody tells you your first 30 reels are supposed to flop
```

```bash
python3 swipe.py captured.tsv --out ~/.claude/instagram/swipe.md
```

It computes the outlier multiple, names the hook formula using the same 26
formulas `/ig-reel` writes from, scores each hook with `hookscore.py`, and
prints what separates the top third from the bottom third.

## Step 4: say what it means, carefully

Report three things and no more:

1. **Which formulas over-index** in the top third, with counts. Two formulas
   appearing four times each across six accounts is a finding. One appearing
   twice is not.
2. **What the top third have in common structurally** that the bottom third do
   not: hook length, whether the payoff is visual, whether the first frame
   moves, where the ask is.
3. **The unclassified rows.** Every hook the classifier could not name is
   either noise or a formula that is not in `hooks.json` yet. Read them by
   hand. This is the most valuable column in the output and it is the reason
   the script prints the count.

Then state the sample size and the confidence in plain words. Forty reels
across six accounts supports a claim. Twelve does not, and saying so is the
difference between research and horoscopes.

## Step 5: turn it into something to shoot

For the top three formulas, write **the user's version**: their own story,
their own number, in the shape that is working. Hand each one to `/ig-reel`
with the formula id already chosen.

Never hand back "make a reel like this one". Hand back a hook line they could
say tomorrow.

## Output

```
SWIPE  ·  38 reels  ·  7 accounts  ·  baseline: account median

OUTLIERS (above 3x)
  38.4x  hook 86  #3  Nobody Tells You   @acct_a    412,000  (median 10,700)
  11.2x  hook 79  #9  The Steal          @acct_c    180,000  (median 16,100)
  ...

WHAT IS OVER-INDEXING
  #3 Nobody Tells You   x5 in the top third, 0 in the bottom
  #2 Negative Command   x4
  median hook length    8 words up top, 19 at the bottom

UNCLASSIFIED (6)
  Two of these are the same shape and it is not in hooks.json: a hook that
  opens on someone else's comment read out loud. Worth adding.

YOUR VERSION
  #3  "Nobody tells you the first 20 proposals are supposed to lose."
  ...
```

Write the swipe file to `~/.claude/instagram/swipe.md`. `/ig-reel` and
`/ig-plan` both read it, which is the point: after this runs once, the rest of
the pack is working from the user's own evidence instead of from defaults.

Nothing is posted, followed, liked or messaged by this skill. It reads.

## END instagram/ig-viral


## BEGIN video/background-music

---
name: background-music
description: Generate and mix royalty-free background music (BGM) for short videos — procedural synth bed in calm, horror, upbeat, pixel/chiptune, tech, or cinematic mood, ducked under voice-over with ffmpeg. Use when a video needs background music, a music bed, horror ambience, or chiptune backing and no licensed track is supplied. No API key, no downloads, stdlib Python only.
---

# background-music

Original in-house skill. The bed is synthesized locally, so it is
royalty-free and safe for commercial brand videos. Never substitute a
downloaded/copyrighted track unless the user supplies it or its
licence is verified.

## Generate a bed

```bash
python3 ~/.claude/skills/background-music/scripts/bgm.py \
  --mood pixel --duration 40 --out bgm.wav
```

- Moods: `calm` (calm explainers), `horror` (horror stories), `upbeat`, `pixel` (chiptune square arp, retro/RPG stories), `tech` (tech HUD/news), `cinematic`.
- `--duration` = exact video length in seconds; the script fades in
  0.4 s and out over the last 1.2 s, peak-normalized.
- `--bpm` and `--seed` optional; same seed = same bed (reproducible
  rebuilds). Change seed for a variation, not the whole arrangement.
- Output is 44.1 kHz stereo WAV. Convert/mux with ffmpeg as needed.

## Mix under voice-over (ducking)

BGM must sit *under* narration, never fight it. Sidechain-duck it:

```bash
ffmpeg -i video.mp4 -i vo.wav -i bgm.wav -filter_complex \
 "[2:a]volume=0.35[bg];[bg][1:a]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=300[duck];[1:a][duck]amix=inputs=2:duration=first:normalize=0[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -shortest out.mp4
```

Rules learned in production:
- Voice-over stays one continuous track at +0.5 s offset; never speed
  it up or trim pauses to fit music. Music adapts to VO, not reverse.
- Final loudness about -14 LUFS for IG/TikTok/YouTube Shorts; check
  with `ffmpeg -i out.mp4 -af loudnorm=print_format=json -f null -`.
- Horror: keep a silence dropout just before the last line / question
  card, then a stab or boom on the card — scarier than constant drone.
- No BGM swell over the hook's first spoken words; fade in under them.
- End card cuts in exactly when VO says the brand name; let the bed
  resolve/fade there, not mid-phrase.

## Verify before delivery

1. `ffprobe` duration matches the video; no clipping (peak < 0 dBFS).
2. Listen-check levels: VO clearly intelligible over the bed on a
   phone speaker; bed audible in pauses.
3. Report mood, bpm, seed, and file path with the video report.

## Install / reinstall (VM is replaced; only <workspace> survives)

Keep the canonical copy of this folder in a directory that survives, shown
below as `<skills-dir>`. Install into Claude Code with:

```bash
ln -sfn <skills-dir>/background-music ~/.claude/skills/background-music
```

## END video/background-music


## BEGIN video/blender-character-workflow

---
name: blender-character-workflow
description: Create or repair editable Blender characters from character reference art. Covers nine-view references, reference alignment, face and hair shaping, multi-view validation, and optional extension to full body and rigging. Use for recreating anime-style characters, building complete faces, and delivering character project files. Not for generating standalone 2D portraits or for unrelated Blender scenes.
license: MIT
---

# Blender Character Workflow

> Local install: read [references/local-vm.md](references/local-vm.md) first — Blender path, headless Cycles-CPU-only rendering, nine-view substitutes for the missing `imagegen` skill, and scope limits on this machine.

Work toward the user's chosen reference and intended use. Deliver a project that actually opens, plus render evidence that shows how close the likeness is and what the model is usable for. A prototype, a static character, and an animated character are different scopes of completion. Never infer that the likeness was achieved from the fact that a script ran successfully.

Local improvements, a file that reopens, and geometric consistency checks do not mean the user has accepted the overall likeness. When the user asks for a detailed recreation, a rough model that has only the main identifying features is still an intermediate result, and a better look gained from source-image textures does not prove that hidden structure is correct. Do not promise a "perfect recreation".

## Getting started

- Read the project notes, then check the source image, approved references, existing models, textures, scripts, and the actual Blender version. Look at the image content first; do not model from file names or text descriptions in the conversation alone.
- If a conversation reference does not include the image, try reading the original conversation and known project assets. If the target image is still unavailable, ask the user to resend it; do not switch to a different character on your own.
- Determine the scope from the request. When only repairing the face, leave the unrelated body and hair alone; enter the full-body stage only for a complete character. If the intended use is unclear and affects topology, rigging, or delivery format, ask about that one item while continuing asset checks that do not depend on the answer. State any reasonably assumed scope; no reply does not mean the user has agreed to drop parts visible in the source image.
- Keep updating the current scope and the list of open fixes as feedback arrives. "Head and hair" does not automatically include the neck; remove parts the user has explicitly said they do not want. Preserve constraints such as a face shape the user has corrected, and after fixing one item continue with the other requested issues.
- Work in a new version by default and preserve the user's manual edits. If a new reference changes the character, start a separate version chain and do not carry over the old character's features.
- When only logging actions, doing a retrospective, or updating the skill, do not regenerate, modify, or switch the Blender project. Keep project paths, parameters, and historical evidence in the project docs, and write reusable judgment into the skill.

## First modeling step: generate nine-view references

When starting a new character model from a source image, first generate and check 9 separate reference images, then move on to reference alignment and geometry. If a checked, acceptable nine-view set already exists for the same character and version, reuse it and fill in only the missing views; do not regenerate the whole set for a local model repair. If the user explicitly adjusts the view scope, follow the user. Updating only the skill or docs does not trigger image generation.

- One horizontal view every 45°: front 0°, front-left 45°, left 90°, back-left 135°, back 180°, back-right 225°, right 270°, front-right 315°; plus one top view from directly above, 9 images in total. Do not generate a view from directly below by default.
- Left and right are the character's own: in the left view the nose tip points screen-right, and in the right view it points screen-left. The top-view camera looks straight down from directly above, with the character's front facing the bottom of the frame; a front view with the head bowed is not a substitute for the top view.
- Read the imagegen skill and view the source image first, then use the built-in image generation tool with a separate call for each view. All views reference the same source image and the same character constraints, keeping face shape, facial features, hairstyle, colors, expression, and the current scope of work; when making only the head and hair, do not add a neck or body.
- Use a consistent white background, square frame, complete silhouette, and margins; horizontal views require the same scale, camera height, and orthographic projection. Check each image's actual direction, cropping, and character features, then compare silhouettes, key points, and hair-strand structure across images. Fix clearly wrong views first; do not accept them by file name alone.
- Keep the source image as the primary reference, and mark hidden structure at the sides, back, and top as design completion. Generated images are not geometrically calibrated; where they conflict, the source image wins, and record what has to be unified during modeling. Do not treat them as strictly consistent 3D projections.
- Save the 9 separate images, source image, view names, prompts, and provenance in a dedicated version directory inside the project, with an index for viewing them one by one. Continue modeling once the reference check is done; finishing the reference images does not end the modeling task.

## Production and validation

When production starts, read [Production and validation workflow](references/production-workflow.md) and use the parts that match the current stage; not every stage has to be run.
When using generation scripts, batch deformation, or automatic framing, or when modifying an existing project, also read [Blender execution and version reliability](references/blender-reliability.md), which also covers checks of parametric midlines and periodic seams.
When the user stresses the source image's look, silky hair, UV alignment, lighting, grayish or pale skin, or blush, or when handling local UVs or transparent hair-card edges, read [Static illustration finish and occlusion diagnosis](references/static-illustration-finish.md). Use its methods as needed for grayish-skin diagnosis, image-texture UV validation, fine-strand hair finish, and the transition from crown to long hair.
When refining the look of the eyes, use that document's layered "eye surface, iris, and lenses" diagnosis; for hair roots and the back-of-head junction, first isolate the support surface, inner layer, and fine strands. For native curve checks, shading-mode inputs, and live viewport problems, see the execution reliability document.
During successive hair-finish fixes, follow that document's "hair finish correction loop": locate the responsible surface and texture before deciding on a change, keep a usable baseline, and separate adopted, rejected, and still-unverified experiments.
When bangs show regular gaps, sideburns pick up skin color, or the top view shows a central hole and radial stretching, focus on that document's guidance on boundary sampling, in-face UV interpolation, and pole structure.

1. Complete the nine-view generation and checks above first, then record reference sources, visible information, filled-in content, and unknown areas; check whether the views contradict each other.
2. Align references and cameras, saving units, axes, frame, crop, projection type, and key points; treat views with unknown angles as approximate references.
3. Prefer reusing a head template that suits the character's style, whose source permits the use, and that is actually editable. Build a low-detail face shape and feature volumes first, check the front, side, and three-quarter views, then add density.
4. For a complete face, cover the eyeballs/eye surfaces, eyelids and eye corners, brows and lashes, nose, lip seam and mouth area, chin, and ears; build the neck junction only when a neck is included. The mouth interior, teeth, gaze, closed eyes, and expressions depend on the intended use.
5. Before investing in the full hairstyle and materials, check the rough face form using front, side, and three-quarter grey models with the hair hidden, paying special attention to how the underside of the chin closes and to side-view depth. Source-image projection and baked shadows are no substitute for a geometry check.
6. Extend to body, clothing, accessories, and rigging according to the user's scope. If the face is not up to standard, do not add full-body detail to cover the core problem; if the user explicitly prioritizes the full body, follow that order and report the state of the face.
7. After re-checking the key local views, output the delivery multi-views from the same explicitly saved project version, and report visual likeness, mesh/asset validity, and fitness for use separately. State the objects, methods, and uncovered parts of UV and intersection checks, and report only checks that were actually run.

If a round of shaping does not improve the main problem, determine whether the cause is conflicting references, the camera, the template structure, or the modification method, and change the method where necessary before iterating again. Do not keep adding subdivisions or tweaking parameters without comparing actual renders. When reliable input is missing or the tools are not capable enough, state the specific gap, keep the reusable results, and do not fake completion.

## Choosing tools

- Use Blender Python/CLI for batch building, parameter changes, rendering, packing, and checks; use an available UI tool or structured interface for interactive viewing, sculpting, and the final open check.
- Check connectivity first. An unconnected MCP does not mean Blender is unavailable; if a local CLI works, just continue. Do not write one machine's install path or one particular version as a general dependency.
- When reference art needs filling in or textures need generating, use the image generation capability currently available and read the corresponding skill. Keep provenance and prompts, and mark newly added design; filled-in images cannot serve as measured evidence of hidden geometry.
- This skill does not include an image generation service or the `imagegen` skill. If a new character lacks nine views and the environment has no such capability, state the specific gap and ask the user to supply references or adjust the view scope; you may continue with asset checks, but do not fake completed references. If acceptable references already exist, or the work is only a local model repair, continue with work that does not depend on image generation.
- After a UI paste times out, check whether the input has already appeared before deciding to retry, so it is not executed twice. Confirm UI state, CLI exit code, existence of output, and actual content separately.

## Delivery and cleanup

A production delivery contains the current `.blend`, actual render comparisons, necessary check results, and a short explanation. After packing, reopen the final file and confirm the state of textures, cameras, editable objects, and modifiers. Make commitments only for verified uses; if animation has not been tested, do not call it an animation-ready character.

When the user asks for cleanup, stop the related write tasks, list the projects and backups of the currently authorized project, prefer moving them to the trash while keeping a recovery list, and verify leftovers and the currently open scene. Establish whether to clean up the native `.blend`/numbered backups or the whole generated directory; carry out requests with a clear scope directly, without asking for confirmation again. Do not let cleaning up one project expand into deleting other projects, original references, software, or asset packs. Update project paths in the docs that are no longer valid.

## END video/blender-character-workflow


## BEGIN video/delegated_video_builds

---
name: delegated_video_builds
description: Delegate video rendering to the named builder, verify it actually ran, checkpoint frames resumably, estimate heavy renders, check disk headroom and the builder usage limit, separate requested from confirmed models, and report builder, quota and status without being chased.
---

# Delegated Video Builds

## Delegate the render

- Follow this skill over the render it yourself line in vm_resilient_video_production for who renders a video. That skill still governs workspace storage, checkpointing, and restart recovery, and its foreground rule is met by running the delegated builder in bounded foreground runs you monitor, never as an unmonitored background agent.

- Delegate every video build and rebuild to Claude Code at your configured Claude Code CLI (`<builder-cli>`) by default instead of rendering with your own renderer. Use another builder such as Codex or MiniMax Code only when the user directs that test or switch.

- For a non-interactive Claude Code run, pass `--permission-mode acceptEdits` and `--allowedTools "Bash,Read,Write,Edit,Glob,Grep"` after the prompt so it does not stall asking for file and tool permissions.

- Close standard input for every background or non-interactive builder run, with `</dev/null` or the equivalent for that runner, so a builder waiting for input cannot hang silently instead of building. This applies to Codex and any other command line builder, not only Claude Code.

- Write the build brief to a file in the episode folder under `<workspace>` before you start so the brief, inputs, and outputs survive a VM restart.

- Put a progress contract in every build brief. The builder checkpoints rendered frames into the episode folder under `<workspace>` in batches as it goes, never only in temporary storage, and updates a progress file in that folder at each batch with the stage, frames done against total frames, and the time of the update, so a restart resumes from the last checkpointed frame, losing at most one batch even inside a single long scene, and any chat can read verified progress without asking the builder.

- Estimate a heavy render before it starts from the total frame count, resolution and a timed sample of frames, and state the expected duration, frame count and resumable checkpointing in the message that starts the build. A CPU only realistic render that will take hours is named as hours up front, not discovered by the user through repeated status questions.

- Check workspace disk headroom before a heavy render or a batch of builds starts, and estimate the frames, master and preview size against that headroom. A full workspace quota blocks renders and even log writes, so surface low headroom and the cleanup choice before building, delete only agreed intermediates, and never promise a finish time while the quota cannot hold the output.

- Run the delegated build in bounded foreground runs, one scene at a time where a scene is the natural unit, so the frame checkpointing above loses at most one batch or scene to a restart.

- Never silently substitute your own renderer when the delegated build fails or stalls. Tell the user what failed and ask before changing the rendering route.

## Verify it actually ran

- Check the delegated run output and the episode folder for new or changed files before you claim the build started, progressed, or finished.

- Treat silence from a delegated build as unknown, not as death or success. Check the live process and output files before you stop, restart, or report on it.

- Verify progress before you call a build rendering or progressing. Check recent evidence such as process activity, the output log timestamp and new or changed files. A live process with no activity and no new output is stalled or unknown, never rendering, so investigate, restart it correctly or report the stall plainly.

- Extract the first and last frames of the rendered file and view them before you report a delivery.

- Name the builder and model in the message that starts a build and again in the delivery message, without waiting for the user to ask. When the builder changes mid build, name the new builder and the reason in that same message.

- Separate a requested model from a confirmed serving model. Check the builder output for an unrecognized model warning before labelling a build with that model name, and when the warning appears say requested but not confirmed in the start and delivery messages instead of asserting the model made it. Offer a known model as the alternative when the user needs a confirmed one.

- Correct the record at once if a build used a different route than the one requested.

## Check the builder limit before it bites

- Check the actual usage limit before a long build and when the user asks whether the limit is safe. Capture the token and usage figures from the builder log or usage screen as part of finishing every build, so the delivery message already carries them and a token question is never answered not recorded. Never infer that the limit is safe from the absence of an error so far.

- For Claude Code, enter the interactive session from your configured Claude Code CLI (`<builder-cli>`) and type `/usage`. Read the five hour percentage, the weekly percentage, both reset times and whether usage credits are on.

- For MiniMax Code, read `/usage` in the interactive mcode session. Read the weekly and five hour percentages, the reset time and the untouched credit balance.

- Warn the user before starting when the remaining window plainly risks a cutoff mid build, and offer the choice of waiting for the reset or switching builder. Start on the route the user picks.

- Report usage as one set of facts together. Name what was built, the builder and model, the token total with cache separated from fresh input and output when the log shows it, and the weekly percentage before and after with the change between them.

- Say plainly in that same message when a figure cannot be read, such as a usage screen reporting itself unavailable, and give the last verified figure beside it. Never send a bare token total with no weekly change, no builder and no named build.

## Report status without being chased

- State the queue order and what is building now when more than one video is in progress.

- Send a short status update at each build milestone and whenever a build stalls, fails, or finishes, without waiting for the user to ask.

- Read the progress file, or count checkpointed frames in the episode folder, before answering any status or percentage question. Answer with the build name, stage, verified percentage with frames done against total, when that progress was recorded, and a revised finish estimate from the recent frame rate. A bare still rendering or still building reply is not a status report and invites the next chase, and a percentage is never reported as unreadable while a progress file or checkpointed frames exist to count.

- Send a revised estimate proactively as soon as the frame rate shows the earlier estimate will slip, and again before a stated finish time passes unfinished. Say what changed, such as a restart that lost uncheckpointed frames, and give the new verified percentage beside the new estimate instead of letting the old estimate expire in silence.

- Send the direct labeled preview link in the same message that reports a finished video, and resend it at once when the user asks where it is.

- Confirm which video and which format a correction applies to before you rebuild when more than one build is in flight.

- Work the one build the user points at when several are in flight and they say this one first or focus on this. Do not interleave other builds, proposals or slate questions into that thread until it is delivered or the user switches.

## Available connectors

- Use your agent's connector and skill search to find other connectors and related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Sample the first episode or first video of a new format and get it approved before you queue the rest of the batch.

- Split a long delegated build into per-scene runs and join the finished scenes when a single run keeps dying.

## END video/delegated_video_builds


## BEGIN video/generated_media_route_check

---
name: generated_media_route_check
description: Check an AI video, photo-to-video or 3D animation route can actually run before promising it, separate a named language model from its coding harness and from a video generator, get approval for any different route, and name the verified builder on delivery.
---

# Generated Media Route Check

## Check the route before promising

- Pin down the exact outcome before choosing a tool, including whether the original photo subjects must move naturally, whether true 3D geometry is required instead of a 2.5D parallax effect, and the requested duration, style and format.

- Verify that the chosen generation tool accepts this account, region, input and request before saying it can be done or is being made. Say you are checking the route while that is still unknown.

- Claim a build has started only after the tool or builder has accepted the work and that acceptance is visible in its output, status or files.

- Treat a permanent refusal such as an unsupported account region as a standing limit for that tool and account. Do not retry the same refused route on your own initiative or promise it again for a similar request. When the user explicitly asks for that refused tool again, warn before starting that it was refused for this account and offer the working alternatives first, and run it only if the user still insists after that warning.

- Label the dimension and render method in the message that starts a build and again on delivery, such as flat 2D animation, 2.5D parallax or true 3D geometry. Never let a quality score or the word full imply 3D for a flat cut.

- State the role of any model the user names when it could be read two ways. Say whether it is the builder making the video or the subject the video is about, in the first message that uses the name.

- Separate a named language model, the coding harness that lets it write and render code, and a video generation model that outputs moving pictures. Never assume naming the model means the user accepts the harness, and never promise direct generation from a model until you verify that route actually outputs video.

- When the user says to use a model directly and not through code, stop any code build already running, explain the model, harness and generator distinction plainly, and test the claimed direct route at the smallest scale before offering paid or quota-spending alternatives.

## Handle a refusal or a different route

- State plainly which tool refused, why it refused in ordinary words, and whether retrying could help. Distinguish an account region limit from the place the user is physically in when the evidence separates them.

- Present every fallback as a different result, not the same result by another name. Spell out what it cannot do, such as procedural bobbing instead of natural movement, or a stylized recreation instead of the photo subjects themselves moving.

- Start a fallback only after the user approves that exact fallback. A question about whether another builder could be used is not approval to build the fallback already offered.

- Stop and verify the stop when the user rejects a route that is already building. Report honestly when it cannot be stopped, and do not deliver the rejected cut as if it were the requested one.

- Restate the route and its tradeoffs when the user raises the requirement, such as full 3D after rejecting 2.5D, before starting the replacement build.

## Name the builder truthfully

- Name the builder only from verified run output, build files or a builder report you have read. Separate the authoring tool, the scene or model tool and the final renderer when they differ.

- Say you are checking when the user asks what built something and the record does not settle it. Never name a plausible tool, engine or style system that the record does not show.

- Correct an earlier wrong builder or route claim in the delivery message itself, naming the actual builder and route, even when the user has moved on to another topic.

- Deliver the preview with the actual builder and route, any duration or resolution that differs from the request, and the honest limits from the build report that affect whether the result matches what was asked. A quality score alone does not carry those caveats.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Show one sample still or a two-second test from the fallback route and get it approved before a full build when the fallback changes how the result looks or moves.

- Keep the source file, the refused route and the approved route in the project folder so a later request starts from the known limit instead of rediscovering it.

## END video/generated_media_route_check


## BEGIN video/motion-design-animation

---
name: motion-design-animation
description: Professional programmatic character animation and motion design — 12 Principles, rigging/FK/IK, walk/run cycles, lip sync, cinematography, 17 motions, 19 expressions, visual quality gate. Use for any character animation, video, or motion-design task.
---

# Motion Design and Character Animation

## Produce a professional animated video programmatically

- Start from the script, not from the code.
- Read the script and name the emotional arc in one sentence before you draw anything.
- Fill in `templates/storyboard.md` with one row per shot before you build.
- Keep every animation deterministic. Never use `Math.random`, `Date.now`, or time based logic in a rendered frame.
- Render at 30 fps. Use 1080x1920 for final videos and 720x1280 for fast exercise renders.
- Work on a CPU only machine by keeping renders short and pointing `TMPDIR` and every frame cache into the workspace, since `/tmp` is only 512 MB.

## Learn the craft before you animate

- Read `research/12-principles.md` and apply anticipation, squash and stretch, staging, follow through, and easing to every movement.
- Read `research/rigging-kinematics.md` before you build any jointed character.
- Read `research/walk-run-cycles.md` before any walk or run. Pin the stance foot to the ground and bend the knee on the swing leg.
- Read `research/lip-sync.md` before any talking. Map Whisper word timings to visemes and let the mouth lead the audio by 1 to 2 frames.
- Read `research/cinematography.md` for shot choice, safe areas, and camera moves.
- Read `research/color-lighting.md` for the project palettes and caption contrast rules.
- Read `research/pacing-editing.md` for scene length, beat sync, and the 3 second hook rule.
- Record every new technique that works in your project notes. Record failures there too, so the next run does not repeat them.

## Use the character system

- Import from `src/index.ts`. It exports the easing library, the mascot component, the jointed rig, the motion library, the expression library, lip sync, and camera helpers.
- Use `src/character/Mascot.tsx` for the grey speech bubble mascot. It swaps expression sprites, blinks on a deterministic cycle, breathes, and squash stretches. Never give the mascot a neck, a human torso, human proportions, or human clothes.
- Use `src/character/Rig.tsx` for a humanoid character. It uses head 1/7.5 of height, legs 50 percent of height, arms reaching mid thigh, and pivots at shoulder, elbow, hip, knee, and ankle. Read its `POSTURE_CHECKLIST` comment before you render a pose.
- Use `src/motion/motions.ts` for the 17 motions. Each takes frame, fps, and a config with duration, speed, intensity, direction, and expression, and returns a frame transform.
- Use `src/expressions.ts` for the 19 expressions. Each expression sets the face and the body language together, never the face alone.
- Use `src/camera.ts` for push in, pan, parallax, and shot presets. Keep the camera move slower than the character move in the same shot.

## Build the video in order

- Analyse the script and fill in the storyboard.
- Generate the voiceover once with ElevenLabs and never regenerate it to retry. Save it under the episode folder.
- Transcribe it with faster-whisper and clean the wording to match the script exactly.
- Build the scenes from the storyboard, one scene at a time, with the caption pill and headline in place.
- Mix the voiceover with a low ambient music bed in FFmpeg and fade in and out.
- Render a preview, evaluate it with the quality gate below, fix the worst issue, and render again. Allow at most 2 re-renders per exercise or scene.

## Run the visual quality gate

- Never treat a successful render as proof of quality.
- Extract frames with FFmpeg, for example `mkdir -p frames && ffmpeg -i video.mp4 -vf fps=2 frames/%04d.png`, and read every frame yourself.
- Build a contact sheet from those frames and check composition, character consistency, clipping, overlaps, distortion, and text readability.
- Extract consecutive frames around every fast move and check for foot sliding, X legs, and props crossing the face.
- Score the video out of 100 against the checks above, and name the defect behind every point lost. The target is 90.
- If the score is below 90, record the specific fix, apply it, and re-render once. If it still fails, record the gap honestly instead of inflating the score.
- If you could not view a frame, say so. Never fabricate visual verification.

## Use the mascot correctly

- The mascot is a grey speech bubble. The bubble is the head and the body, about 50 percent of total height.
- Its expressions change only through eyes, brows, and mouth, plus symbols such as `?`, `zzz`, and the anger mark.
- Its sprites live in `<episode>/mascot/sprites/`. The transparent re-keyed set belongs in `<episode>/mascot/sprites-transparent/`.
- Animate it by swapping sprites, crossfading expressions, squash and stretch on the bubble, bobbing, and cycling the 8 walk frames. Never bend it with joints.
- Keep its white gloves, white sneakers, and thick black outline. Keep the blue disc only when the scene calls for it, and never leave a white box behind it.

## Know the common mistakes

- A flat puppet with no shading, no overlapping limbs, and no ground shadow.
- A human head at 1/4.3 of height instead of 1/7.5, a 44 px stick neck, and arms that stop at the hip.
- Legs crossing into an X during a walk, and a planted foot sliding frame by frame.
- A prop such as an umbrella pole passing through the face.
- Squash and stretch inverted, so the ball is wide in the air and tall on impact.
- A mascot rendered with a white background box instead of a transparent background.
- Check this list, and the failures in your project notes, before you start a new video.

## END video/motion-design-animation


## BEGIN video/one-take

---
name: one-take
description: Make short motion films as ONE continuous take on the PIL pipeline — one virtual camera over one world, every beat growing out of the one before, 180-degree-shutter motion blur, and an oracle that measures continuity before a human watches. Use for tech-news videos and any narrated explainer where the current card-stack format reads like a slideshow. Not for long-form edits or multi-scene dramas.
---

# one-take

A motion film that never cuts to the next slide: every beat grows out of
the one before, one continuous camera, continuity measured by an oracle.
Built for our own PIL renderer on a CPU-only machine — no browser, no
WebGL, no third-party code. All code in this skill is original;
the method was informed by published references on
continuous-take motion (see "Method notes" at the end), never copied
from them.

## When this skill, and when not

- A narrated explainer or news video (30–60 s) where the card-stack
  format reads like a slideshow — **yes**. This is a tech-news format.
- A launch / teaser / intro clip where one idea carries the whole film
  — **yes**.
- A film whose beats are genuinely separate scenes with no shared
  element — **no**. If nothing can survive a boundary, say so and use
  the card format instead of faking a carry.
- Long-form editing of existing footage — **no**.
- A film that needs real 3D — **no** (the CPU rasterizer path is a
  separate tool; this skill is 2D world + camera).

## The idea in one paragraph

One world, bigger than the frame. One camera that moves through it and
never cuts. At every boundary between beats, something on screen
survives and visibly becomes the next beat: a line becomes a pipeline,
a block morphs into a shield, two rows slide together into a badge, a
badge shrinks into a question mark. The camera chases the carrier, so
the viewer never has to re-find the picture. The presenter (robot,
captions, side panel) sits in screen space, fixed, while the world
moves behind them. The film is a pure function of time — seek to any
time, get the same frame — so motion blur is a real integral over the
open shutter, not a filter.

## The protocol — in this order, no skipping

### 1 · Deconstruct the reference before touching anything

Measure the film you are replacing (or the reference you want the feel
of) in numbers: beat lengths and their variation, how much of it is
dead still, where the cuts are, how fast the fastest move is (px/frame
at 30 fps). Write the numbers down. A film built without measuring
comes out on a uniform cadence — twice in a row, in our experience.

### 2 · Concept — three central ideas before any beat sheet

A concept is one sentence about the *picture*, not the product: the
single idea the film is made of. Write three that differ in that idea
— not three stories told with the same cards:

- **one element transforms through everything** — a line is the
  timeline, the pipeline spine, the shield outline, the question mark;
- **one camera move through scale** — start tight on the hook, pull
  out to the whole story, dive into the one detail that matters;
- **a chain reaction** — every beat is the collision that starts the
  next;
- **a before/after split** — the same beats as a slideshow on one side
  and carried on the other, until the carried side wins.

For each: the hook frame, what carries every boundary, what it rules
out, and its look (palette, stage, camera grammar). Show the three and
let the user pick. Never default to the previous film's look: palette,
stage, camera grammar and transitions are chosen fresh every time.

### 3 · Beat sheet — rhythm *and* carry

Write the chosen concept as a beat sheet: `t · beat · what moves ·
what is still · what carries into the next beat · camera`.

**Rhythm.** Vary beat lengths by ≥ 4× (a 0.25 s hit next to a 2.5 s
hold). Beat-length coefficient of variation ≥ 0.25 or the film is a
metronome. At least 25% of the film dead still (camera truly still —
a slow push is not a rest), with at least one rest ≥ 1 s. One story,
not a catalogue. Small elements, big ground.

**Carry.** At every section boundary, name the thing that survives it
and what it does: a container that becomes the next scene
(`morph_rect`), a stage that opens from the subject, a camera that
pushes into a card until it *is* the scene (`zoom_through`), a cast
that folds into the lockup. If nothing survives, it is a slide change,
whatever the rhythm. Bare cuts belong only to a burst of hits and the
end card. The hand (or the robot's pointing arm) is the cheapest
carrier: keep it on screen across a boundary it caused.

### 4 · Compose — one world, pure functions of time

- Build the world once: a canvas bigger than the frame (typically 1.5×
  wide, as tall as the beats need), every element drawn from pure
  functions of absolute time. No state that accumulates across calls;
  no `random` on the render path (`moves.rng(seed)` for anything
  seeded).
- Draw from `one_take.moves`: entrances (`word_rise`, `pop_in`,
  `type_on`, `tick`), carries (`morph_rect`, `iris`, `zoom_through`,
  `hop`, `gather`, `ribbon`, `seal`), contact (`impact`, `press`,
  `cursor`), and the camera (`one_take.camera.VirtualCamera`).
- Moves from the library, curves chosen by t80: snaps (`expo_out`,
  t80 ~0.23) for landings and stamps; springs for things that should
  ring; smoothstep for gentle moves. One hand-rolled smootherstep
  everywhere makes every move the same soft S-curve.
- The camera is keyed but operated: key the subject ~0.1 s ahead on
  `sine_in_out` to follow it, key the landing point before a snap on
  `expo_in_out` to whip to it, add a hand (slow two-sine float, zero
  in the holds) and `shake` on every landing. Draw a faint lattice
  farther back, or on an empty ground the move does not read.
- The presenter layer (robot, karaoke captions, side panel) is screen
  space, composited after the camera crop. The robot points at the
  content: its right arm (viewer's left), body and head turning left.
- Legibility: when a word or number carries the meaning, the camera
  owes the viewer a readable moment of it — big enough, square enough,
  long enough, not crowded by a second subject. Check with numbers
  (em height in the read window), not by eye.

### 5 · Render — stills first, drafts at 30 fps, blur on the final

- Stills before any render: have your film's renderer output one still
  per beat plus every boundary. Read every still yourself: overlaps, clipped
  text, the carrier visible across each boundary, the robot's arm
  direction, the subject never leaving the frame.
- Drafts at 1080p30 with the shutter off (one sample per frame). No 60 fps
  render before the cut is accepted.
- Final render with the 180° shutter (`one_take.blur`, adaptive
  samples, default 3): each moving frame is several sub-frames across
  the open shutter, averaged in linear light. Holds are detected and
  skipped (byte-identical). Never integrate across a cut.
- Mix the voice-over once at +0.5 s with a low music bed in FFmpeg,
  fade in and out. The VO is generated once and never re-recorded to
  retry; captions come from its word timings.

### 6 · Verify with the oracle before showing a human

Run `one_take.oracle` on the beat sheet, the camera and the carriers.
It fails a film whose beats replace each other (carry score < 0.5),
warns under 0.7, fails uniform cadence, fails a film with no rest, and
fails any subject that leaves the frame. Its numbers are in the beat
sheet file next to the film. If the oracle fails, fix the beat sheet,
not the score.

### 7 · Human review

Show the stills, then the draft. The user judges with their eyes; the
oracle only catches what numbers can catch. Record what was rejected
and why in the film's case notes, so the next film starts where this
one ended.

## Hard rules (each one cost a cut)

- **Never replace a beat — carry it.** Something on screen survives
  every section boundary and visibly moves or scales into the next
  beat. Mutually exclusive scenes are slides even with perfect rhythm.
  The exceptions are a burst of hard-cut hits and the end card.
- **Never cut on a metronome.** Equal beat lengths read as slides no
  matter how good each beat is. Beat-length CV ≥ 0.25.
- **Never let the frame be always in motion.** Rests are what make
  the bursts land. A slow push in a hold is motion, not a rest — keep
  the camera dead still in the holds.
- **One camera, one direction per stretch.** A camera that reframes
  on every beat is a metronome, and alternating sides flips the
  picture's direction each time. Move with a reason: follow the thing
  that turns, or step back along one direction.
- **The cause must be visible.** The robot's pointing arm, or the
  carrier itself, must be on screen when a beat changes. A world
  reacting to nothing reads as a screensaver.
- **Moves from the library, curves chosen by t80.** Never re-derive a
  spring or an ease with fixed constants.
- **Fast moves need the shutter.** Over 80 px/frame without motion
  blur strobes into copies. The default shutter is the fix; a PIL
  Gaussian blur is not.
- **A camera that chases, and never loses the subject.** Declare the
  subjects that must stay in frame; the oracle fails any frame where
  one leaves it. For a snap, key where it lands before it moves.
- **The move serves the information — never the other way round.**
  When the VO names a word or a number, the camera owes the viewer a
  readable moment of it.
- **Small elements, big ground.** Full-bleed footage is the exception
  (one calm hold), not the rule.
- **No particles / confetti / speck bursts.** They read as a template.
  Let the type itself land with squash and wobble if a beat needs a
  flourish.
- **No stock motion-graphics icon vocabulary.** Film-strip cards,
  play-button triangles, picture-placeholder glyphs, gold coins, keys
  for "API", gears, lightning bolts: the clip-art of traditional MG.
  When a beat needs "a clip", "an image" or "money", show the real
  thing from the film or the concept's own material, never the icon.
- **No on-screen "Scene" labels.** Never.
- **Everything deterministic.** Seeking twice to the same time gives
  the same frame. No `random`, no wall-clock, no unseeded noise on the
  render path.
- **Drafts at 30 fps.** No 60 fps render before the cut is accepted.
- **Never copy another skill's code or text.** This skill is original.
  Method references are read for the idea, implemented here from
  scratch.

## Files

| path | what |
|---|---|
| `SKILL.md` | this protocol and the hard rules |
| `one_take/__init__.py` | package entry: `moves`, `camera`, `blur`, `oracle` |
| `one_take/moves.py` | the move library: curves (with measured t80), entrances, carries, contact, `chase`, `spline`, `shake` |
| `one_take/camera.py` | `VirtualCamera`: keyed camera, log-space zoom, hand float, landing shakes, crop/project/screen-travel |
| `one_take/blur.py` | 180°-shutter motion blur: sub-frame sampling, linear-light averaging, adaptive sample count, hold detection, cut guard |
| `one_take/oracle.py` | the acceptance oracle: continuity (carry score), rhythm, stillness, audio levels, framing |
| `README.md` | how to use the skill, and its first film |

## Relationship to motion-design-animation

That skill is the character and craft layer: the 12 principles,
rigging, the mascot, the 17 motions, the 19 expressions, the visual
quality gate. This skill is the *film* layer on top of it: one camera,
one world, carries between beats, the shutter, the oracle. A film uses
both — motion-design-animation for how things move, one-take for how
the beats join. Do not duplicate the motion library here; import what
you need from there and keep this skill about continuity.

## Method notes

The method was informed by reading published writing on
continuous-take motion film (in particular the public OneTake skill's
SKILL.md and its rhythm/composition/motion-library references, read
as method reference only). No code, text, or assets were copied from
it; every line in this skill was written from scratch for the PIL
pipeline on this machine. The numbers in the oracle (carry 0.5/0.7,
rhythm CV 0.25, rest 25%) are our own thresholds, calibrated on our
own films (the Anthropic one-take test film is the first calibration).

## END video/one-take


## BEGIN video/serial_episode_sample_gate

---
name: serial_episode_sample_gate
description: Gate a new video series or new visual style on an approved part 1 sample with a real story synopsis, natural pacing, personal character build, introductions on first meeting, a narrator budget and an audited voiceover duration, before building the remaining parts.
---

# Serial Episode Sample Gate

## Present the story before building

- Give a synopsis as the story itself when the user asks what a proposed series is about or asks for a synopsis, covering the premise, the central conflict, how it escalates and how it ends.

- Add an episode breakdown only after that story synopsis, or when the user asks for the episode list itself. A title, a one line premise or an episode list alone does not answer a synopsis request.

- Confirm the story before recommending a style or starting a build when the series is new, unless the user has already chosen both, so style work never runs ahead of a story the user has not accepted.

## Choose a style the user can find and judge

- Check which styles the account and its currently running or scheduled series already use before recommending one, and leave a style already in use out of the options unless the user asks to reuse it.

- Verify each recommended style in the actual style catalog or local install before naming it, and give the exact searchable gallery display name together with its slug when the two differ. Never present a slug as the gallery name.

- Describe what the viewer will actually see in each option, including whether people appear full body, as silhouettes, in first person point of view, or not at all, and whether the scene is mostly empty space. A style name alone does not let the user judge fit for a story about people.

- Stop and recheck the catalog when the user cannot find a named style, and correct the name before any build starts. Do not build in a style whose identity is still unresolved.

## Build episode 1 as the sample

- Build only episode 1 first whenever the series, the style or the builder route is new to the account, even when the user says to build all episodes. Say plainly before starting that episode 1 is the sample and the rest wait for approval of its preview.

- Treat approval of the story, the style name or the plan as approval to make the sample only. It is not approval of the rendered style, and it does not release the remaining episodes.

- Skip the sample gate only when the user explicitly waives it after being told the remaining episodes would be built before the rendered style is approved. A general instruction to build everything is not that waiver.

- Name the builder up front before the sample build starts. When the usual builder is unavailable or has hit a limit, say so and get approval for the substitute route before building, instead of letting the user discover the substitution by asking.

- Redo only the episode 1 sample when the user rejects the style, keeping any approved voice or script assets. When a batch was built under an explicit waiver, ask before rebuilding or deleting the later episodes, unless the user has already ordered it.

## Check and send the sample

- Extract and view frames from the start, middle and end of episode 1 before sending the preview, and confirm the people the narration names are clearly visible in the way the chosen style promised.

- Hold the sample as failing when a story about people renders as empty rooms, an empty point of view corridor or a small silhouette, unless the user approved that treatment knowingly. Report the gap and fix the sample instead of presenting it as ready.

- Confirm the finished sample still matches the approved synopsis and style description, and name any drift in the delivery message rather than relying on a quality score to carry it.

- Send the checked episode 1 preview with the exact gallery style name, the builder that actually rendered it and the honest limits of that cut, then wait for the user to approve both the story and the rendered style before building episode 2 onward.

## Pace part 1 like a real story, not a plot dump

- Label the sample `PART 1` only. Do not show a total episode count on screen, in the caption or in the pinned comment unless the user explicitly wants the full run announced; a long series earns its length part by part.

- Open with the protagonist's ordinary life before the inciting incident: waking up, the commute, a small personal detail that makes viewers care who this person is. Build the personal stakes first, then let the conflict arrive as a seed near the end of part 1 instead of cramming the whole premise into the sample.

- Introduce each character when the protagonist meets them, not in a catalog montage. The narrator names who they are and their role in one short line, then their own dialogue and behavior show their personality. A viewer finishing part 1 should be able to say who everyone is.

- Budget the narrator. Introductions, time/place transitions and the closing hook are narrator work; the story itself belongs to character dialogue. If narration passes roughly a third of the runtime, shorten introductions to name plus role and move personality into dialogue and visuals.

- Audit pacing from measured audio before rendering. Generate the voiceover first, measure its total duration against the episode cap, and count the breathing room left for pauses between lines. Voiceover that nearly fills the cap leaves no natural pauses and will feel rushed no matter how good the visuals are; trim words until each line can land with a beat of silence or ambient sound around it. Never speed up, trim or overlap voiceover to force the fit.

- Do not promise a daily part in the caption or pinned comment unless the render cost per part actually supports that cadence. Say the story continues in the next part, and commit to a schedule only when it is real.

## Lock assets and continuity across parts

- Keep a reusable asset library for the series: a fixed ID per character, face morph, hair, skin tone, height and proportions, signature wardrobe colors, signature props, recurring sets and camera presets. Every part reuses the locked assets so a person looks like the same person in part 12 as in part 1.

- Track continuity in writing per part: what each character knows, wears, carries and promised, which sets and props appeared, and which story seeds are planted but not yet paid off. Check the tracker before writing the next part, not after rendering it.

## Available connectors

- Use your agent's connector and skill search to find other connectors and related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Show one still in each style beside the episode 1 sample when two styles are close, so the user compares rendered people and framing instead of names.

- Keep the approved episode 1 frames, gallery name, slug and builder in the series folder so later episodes and rebuilds match the sample the user actually approved.

## END video/serial_episode_sample_gate


## BEGIN video/video_brief_conformance_check

---
name: video_brief_conformance_check
description: Turn a video brief into checkable specs for clip count, format, duration, template type, named subjects and their official logos, item type, caption placement, overlay layout and stability, narrative proportion, comparable-video research, ranking reveal, scoring popup and basis claims, and demo-versus-story presentation layers, then verify the finished cut against them before sending the preview.
---

# Video Brief Conformance Check

## Write the brief down as checkable specs

- Extract every checkable spec from the brief before building, covering the number of clips, orientation and format, target duration, sound on or off, video type, and any named person or character who must appear.

- Add placement and size specs for overlays, logos and character cutouts, including how much of the footage they may cover and whether captions render above them. An info box, title card or branding bar that sits above the footage belongs in the space outside the footage frame, not overlaid on the picture, unless the brief explicitly asks for an on-picture overlay.

- Add a variation spec when the brief remakes a reference video or prompt. Record what is borrowed, such as structure or style, and what must change, such as subject, wording, scenes or prompt text, so the result is a variation rather than a near copy.

- Add caption placement as its own spec, including whether captions sit inside the footage frame as a bottom subtitle or outside it, since a frame check alone does not settle where the caption band belongs.

- Add overlay stability as its own spec when a character or mascot overlays the footage. The same character stays put across caption and word changes, and a transition runs only when the character actually changes.

- Add narrative proportion as its own spec when the brief names a main story and a setup. Record which part carries the long stretch and which part stays a short intro, with a rough share of the runtime for each.

- Add identity specs for every named company, product or game segment. Record the official logo that must appear on screen rather than text alone, the channel logo that belongs in any branding bar or top overlay, and, for each item in a list or review, the type or genre plus a brief descriptor its segment must state. In a ranking, the item logo and descriptor appear at its reveal beat, not before it.

- Ask one short question before building when an unstated spec changes the deliverable itself, such as one clip against several or a full portrait crop against a letterboxed one, instead of assuming the larger batch.

- Carry the spec list into any delegated build brief, so the builder checks against the same list rather than rederiving it from the chat.

## Research comparable videos before claiming a gap

- Search comparable videos in the user's language and market as well as global ones, naming local creators and channels in the search, before concluding what already exists. Cover the content of those videos, such as their list, order and reasons, not only their format.

- Report an absence as not found in the searches you ran, with the searches named. Never present an unsearched or thinly searched space as empty, first or unclaimed.

- Verify a reference link the user supplies through its metadata, captions or transcript, or the live page, before asking the user for a title or screenshot. When one route fails, try another route in the same turn and say which routes failed.

## Hold the ranking reveal and state the basis

- Add a reveal spec to every ranking or list brief. Item names stay hidden in the opening montage, transitions and segment starts until that item's reveal beat, in visuals, voiceover and captions alike. A hook may name the contenders the thesis is about, but it must not leak the ranked order.

- Show the scoring method as an on-screen popup early in the video, with each criterion and its weight appearing in step with the narration, instead of leaving the basis only in spoken words or a description.

- State the basis of the ranking in the script, such as awards, critic scores and player impact. Never claim the creator finished, played or tested every item unless that is verified true, and check the script and captions for that claim before recording.

## Match template assets to the video type

- Check every reused template asset against the video type before rendering, so ranking panels, numbered transitions and list graphics appear only in ranking or list videos and plain transitions serve news and other non-list videos.

- Separate a rendering technique from the presentation layer that demonstrated it. One by one enhancement reveals, before and after toggles and numbered technique chips or labels belong to demo and tutorial videos. A story or other narrative video using the same technique is fully polished from the first frame to the end with no reveal transitions and no technique chips, unless the user explicitly asks for the reveal format in that video. Approving the technique or style is not approving the demo presentation layer, so state which presentation layer applies in the proposal or brainstorm before building, and frame-check the start, middle and end of a non-demo cut for leaked chips and labels.

- Read the text on transition, ident and overlay assets in a frame check, since a filename alone does not say what the asset shows on screen.

- Treat a mismatch the build report already names as a defect to fix before preview, not as a caveat to relay with the preview.

## Verify the finished cut against the specs

- Measure the finished file and compare duration, dimensions, clip count and audio presence against the spec list, and do not present the cut as conforming when a measured value misses an explicit target such as a requested duration.

- Walk the narration segment by segment and confirm each named person or character is visibly on screen at the moment the narration names them, in footage, a photo or a cutout.

- Frame-check each named company, product or game segment for its official logo on screen and read the branding bar to confirm it carries the channel logo, not a generic title bar. Check the script or captions of each list or review item segment for its type or genre and a brief descriptor, and fix a missing logo or descriptor before preview.

- Frame-check overlay size, position and caption layering against the brief, and confirm any info box or branding bar sits outside the footage frame instead of covering the picture. When the brief calls for a character to interact with the footage, confirm the cutout is large and central enough to read as interacting without covering the footage whole.

- Check overlay stability across time, not only in still frames. Merge consecutive segments of the same character into one span in the overlay schedule, and confirm no entry transition restarts at a caption or word change inside that span.

- Measure the segment timings against the narrative proportion spec, and confirm the main story carries the long stretch while the setup stays short.

- Frame-check a ranking cut at the opening, every transition and the first seconds of each segment for leaked names, including logos burned into footage, and read the voiceover and captions at those points for names spoken before the reveal. Confirm the scoring popup appears early with its weights in step with the narration.

- Fix a failed spec and recheck that spec before sending the preview. When a spec cannot be met, name that failure in the delivery message and let the user decide, instead of reporting only a quality score.

## Available connectors

- Use your agent's connector and skill search to find other connectors and related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Keep the spec list in the episode folder beside the build report, so a rebuild after a restart or a later correction rechecks the same specs.

- Sample one cut through the full conformance check when a new format or overlay layout is first introduced, and get its layout approved before applying it to the rest.

## END video/video_brief_conformance_check


## BEGIN video/video_narration_timing

---
name: video_narration_timing
description: Align narration to visuals in fixed duration videos and add narration to an existing dialogue video without covering the original conversation.
---

# Video Narration Timing

## Budget the narration before you render

- Generate the voiceover first and measure its total duration before you build any visual timeline.

- Compare the total voiceover duration with the time actually available for narration and keep a small margin for the opening and closing beats. In a video that already has dialogue, that available time is the non-dialogue sections only, not the full runtime.

- Cut narration words or extend the video duration when the voiceover total exceeds the video duration.

- Never trim pauses or silence between sentences to force a long voiceover into a short video.

- Never speed up the voiceover to fit the duration.

## Align each segment to its visual

- Transcribe the voiceover and record the start and end time of every narration segment.

- Place each segment only over the visual it describes and start it only after that visual appears on screen.

- Play the voiceover as one continuous track with a single small offset only when the segments do not need separate placement and no original dialogue has to stay clean.

- Use a 0.5 second offset after a visual change before its narration starts when a single track fits the video.

- Never let a segment cross into the next visual or start while the previous visual is still on screen.

## Add narration to a video that already has dialogue

- Map the existing dialogue and conversation segments with their start and end times before writing any added narration.

- Place added narration only over non-dialogue sections. Never talk over, duck under or caption over the original talking parts unless the user explicitly asks for that treatment.

- Keep the original dialogue at full volume and leave its wording, on-screen text and closing card intact when the request is only to add narration.

- Treat a dialogue stretch as intentional content, not a silent gap to fill. The gap rules below apply to narrated sections, not to conversation the viewer is meant to hear clean.

- Report the dialogue window you protected, with its times, in the delivery message so the user can check that no narration covers it.

## Check gaps and overlaps before delivery

- List every segment with its start time, its end time, and the visual it belongs to before the final render.

- Reject the timeline when any segment overlaps another segment or starts before its matching visual.

- Check the waveform for silent gaps in narrated sections and flag any music only gap longer than 0.5 seconds.

- Fill a flagged gap in a narrated section with a short narration line that matches the visual or move the visual to meet the narration. Never fill an original dialogue stretch this way.

- Check the final mix by listening to the voiceover against the visuals and record any segment that still leads or lags its visual.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Split a crowded visual into two shorter visuals when one narration segment covers two ideas.

## END video/video_narration_timing


## BEGIN video/video_preflight_qc

---
name: video_preflight_qc
description: Check footage provenance, official versus fan sources, segment relevance, demonstrated central event, real footage over labelled substitutes, face stills for realistic people, real result proof in promo videos, repeated scenes, script pronunciation, date claims and quality score before rendering or scheduling a short video so wrong footage and low quality cuts are caught before the user sees them.
---

# Video Preflight QC

## Check the footage before the voiceover

- List every game, product, person and place the script names before you generate voiceover or start a render.

- Write the iconic character, scene and story beat each named title needs on screen, such as its battle, exploration and final encounter for a game retrospective.

- Verify each clip actually shows the named title or the exact product being promoted, and replace generic or lookalike footage before building.

- Check the comments or other audience signals for a list video when the picks could be generic, and fold the strongest audience named entries into the footage list.

- Stop and fix the footage list when a named title has no matching clip, instead of covering the gap with another title under its name.

- Record the provenance of every clip beside it in the footage list, naming the source channel or publisher and whether it is official publisher material or another creator's gameplay. When the brief or the user requires official footage only, another creator's clip fails the check even when credited in the caption, so replace it with official trailers, spotlights, key art or a data animation, and report a shortage before building rather than delivering it as a defect caveat.

- Match each segment's footage to what the narration is discussing in that segment, including the character, role, lane, class or feature named. Official footage of the wrong role or a generic shot from the same title still fails, and unnamed filler footage must still show the topic under discussion.

- Give every scene, clip and info card one appearance in the video unless the brief asks for a recap. Check the segment list and a frame sheet for repeats before preview, since a repeated scene or info card reads as padding even when each source is legitimate.

- Demonstrate the central event or process on screen, not only panels about it. When the narration says something happened, such as agents pairing up, a simulation running or a mechanism working, that segment shows it happening with the actors, the action and the visible result or count. HUD cards, text panels and statistics about the event support the demonstration and never replace it.

- Treat a labelled substitute as a failed check, not a caveat that cures it. Original animation or illustration labelled as not gameplay or not real footage does not pass for a named game or product when real footage of it can be obtained. Obtain the real footage, or report the shortage before building and get the user's approval for that exact substitute before it is built or scheduled.

## Check faces and proof before committing the render

- Render face stills before a full render whenever people are meant to look realistic or good looking, including a smile close-up for each main character. Check the stills for uncanny teeth, a scary or stiff smile, doll-like eyes and mismatched faces between characters, prefer a closed smile or smirk over a toothy close-up, and fix the face in stills rather than discovering it after hours of rendering.

- Show real proof first in a promo or demo video about a tool, system, repo or product. Put actual outputs or results the thing produced on screen, named by where they ran, and keep any feature or component list as support. A list panel about the system does not prove it works, so gather the result artifacts before building and frame-check that they appear.

## Check the script before recording

- List every abbreviation, brand name and proper name that is also an ordinary word before generating voiceover, and respell each phonetically in the voiceover script where the voice would misread it, for example a spoken domain as name dot com, or an abbreviation respelled the way your audience actually pronounces it. Decide whether each is read as letters or as a word in the narration language, keep on-screen text correctly spelled, and settle this before generation because regenerating voiceover after delivery costs approval and credits.

- Check every date sensitive word such as today, tomorrow or release day against the actual publish slot, and rewrite it when the slot has moved.

- Confirm the script covers the story beats the footage list promised, so narration and visuals tell the same story.

- Preflight voiceover credits and approval state before a batch build, and tell the user at once when a build will block on either.

## Gate quality before scheduling

- Audit the finished cut visually segment by segment against the footage list before preview. A source list and a quality score are not proof, since both can pass while a segment shows another creator's clip, the wrong role, a scene and info card that already appeared, panels about an event instead of the event, or a labelled animation instead of the real footage.

- Score the finished cut and report the score with the delivery, naming the defects behind any low score.

- Fix and recheck any cut scoring below 80 before scheduling it, unless the user explicitly approves scheduling that exact cut as is.

- Check the cut for unintended silence, missing captions, a missing thumbnail flash at the start and footage cropped so hard the subject is cut off.

- Present a batch gate result as a list grouped by account with the score and a pass or fix verdict for each video.

- Replace a scheduled file only after the fixed cut passes the gate and the user approves the replacement.

## Available connectors

- Use your agent's connector and skill search to find other connectors and related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Sample one video from a new series through the full gate and get it approved before building the rest of the batch.

- Keep the footage and pronunciation checklist in the episode folder so a rebuild after a restart reuses it instead of rederiving it.

## END video/video_preflight_qc


## BEGIN video/video_preview_delivery

---
name: video_preview_delivery
description: Deliver a finished video preview as a labeled playable link in the same message as the done report, and explain plainly when an upload approval timeout blocks the link.
---

# Video Preview Delivery

## Send the playable preview with the done message

- Send the playable preview as a link in the same message that reports a video finished, gives its quality score or asks the user to approve it. A score, a title or a promise to upload is not a delivery.

- Label each format on its own line with its title, orientation and duration, such as long landscape or short vertical. Never bundle two formats under one unlabeled score, and when the user asks for one format only, send only that one.

- Verify the preview file exists and matches the exact version you are announcing before you send that message, and name the version in the message when more than one cut exists.

- Use a chat attachment only when the user asks for an attachment or the link route is blocked and the attachment route works. Do not substitute attachments for the link by default, since unlabeled attachments are easy to miss or confuse between formats.

- Put the decision you need and the honest limits of the cut in that same message, such as audio that was not ear checked or a builder substitution. Do not make the user ask for the preview before they can judge those limits.

## Say plainly when an upload approval blocks the preview

- State in the same message when no preview link exists yet because an upload approval timed out, expired or was interrupted, and say that the finished file is ready locally. Never compress that state into a bare question about approving an upload.

- Explain what approving a retry does before you ask for it, including that an approval card will appear and that a Muse storage link opens for anyone who has it and expires. Give the exact reply that starts the retry.

- Distinguish approval to upload a preview for the user to watch from approval to publish or schedule the video on a social account, and name the destination of each. Never let one approval question stand for both.

- Check whether an interrupted upload already arrived before you retry it. When the outcome cannot be established, say so and ask before retrying instead of uploading again blindly.

- Treat the user asking where the preview is as the instruction to resend the labeled link, attach it or start the upload retry at once in that message, instead of telling them it is above, telling them to scroll back or repeating the score. The approval card itself is the approval step, so do not ask for the same approval again in chat first.

## Verify the link you hand over

- Send only the link the upload actually returned, with who can open it and when it expires, in the same message as the finished report.

- Confirm the returned link points at the version you announced when several cuts were uploaded in one batch, and label each link with its version.

- When an upload or its check fails and no attachment route works either, say what remains undelivered instead of reporting the video as delivered.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Encode a smaller preview copy beside the master so the preview link stays quick to open, and send the master only when the user asks for it.

- Upload several finished previews in one batch when several links are needed, so one approval covers them all instead of timing out one file at a time.

- Add a contact sheet or thumbnail beside the playable preview when framing needs judging, never as a substitute for the preview itself.

## END video/video_preview_delivery


## BEGIN video/video_style_verification

---
name: video_style_verification
description: Present visual style options with exact gallery names and contrasting example images, verify a named style is visibly present across a finished video, and audit in-flight or scheduled videos when the style rule changes.
---

# Video Style Verification

## Present style options the user can judge

- Give the exact searchable gallery display name for each style option, not only its slug, and say in one line what the viewer will see in that style.

- Show an example image for each option in the same message that presents the options, without waiting to be asked for pictures. Use the same scene across options so the comparison is about the style.

- Make the options visibly contrast in medium, palette and composition before sending the sheet. View the sheet yourself first, and redo it bolder when the panels read as the same soft illustration in different names.

- Wait for the user to pick a style before rebuilding, and keep approved voiceover, script and captions unchanged across a style-only rebuild unless the user asks to change them.

## Define the style before building

- Write the observable markers of the requested style into the build brief before rendering, covering layout, palette, typography, framing, motion and any recurring visual elements.

- State how much of the frame and runtime the style must carry, such as full-frame scenes or a named overlay over real footage, so a thin decorative layer cannot pass as the style.

- Name the old-style elements that must not appear when the requested style replaces an earlier one.

- Keep any required real footage or screenshots inside the defined style treatment when both are requested, instead of letting raw footage displace the style.

## Verify the finished cut

- Extract and view frames from the start, middle and end of the finished file, plus at least one frame from each distinct segment, before previewing or scheduling it.

- Judge each defined marker from the frames themselves, without relying on the builder report, the file name or a quality score as proof of style.

- Treat the cut as failing the style check when the markers are barely visible, appear only in a title card, or sit as a thin layer over mostly untreated footage while a full style was requested.

- Hold a failing cut from scheduling and report plainly that the style is thin or missing, then rebuild it or ask the user to approve that exact cut as a different format.

- Name the markers you actually saw when you report a pass, so the style claim shows what was checked.

## Audit in-flight and scheduled videos when the rule changes

- List every in-flight build and upcoming scheduled video for the affected account or brand as soon as the user sets or replaces a style rule, and check each one against the new rule before its slot.

- Acknowledge the new style rule at once, but confirm it is applied only after the active briefs and scheduled cuts have been checked, and say which ones still use the old style.

- Surface an old-style scheduled cut early enough to rebuild and swap it before the slot, with the replacement ready or a clear swap decision asked in time.

- Verify a swap from the scheduled post itself by matching its media to the replacement file and viewing frames from that scheduled media, instead of assuming the new file took the slot. Say the swap is unverified when the scheduled media cannot be identified.

- Say plainly before the slot when an old-style cut remains scheduled because no swap decision arrived, rather than reporting it as following the new rule.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Show one short moving scene in the chosen style and get it approved before a full build when the style is new to the account, since a still example cannot prove the motion treatment.

- Keep a short style sheet with approved example frames in the brand folder so later builds and checks compare against the same reference.

## END video/video_style_verification


## BEGIN video/vm_resilient_video_production

---
name: vm_resilient_video_production
description: Build long videos on a VM that can restart at any time so work survives, installs stay in place, and renders finish.
---

# Build Videos That Survive a VM Restart

## Keep everything in the workspace

- Store every input, script, voiceover, caption file, renderer, and tool install under `<workspace>` because only that directory survives a VM replacement.

- Install command line tools under `<workspace>/tools` and never rely on a global install because a global install disappears when the VM is replaced.

- Use the workspace copies of the Codex and Claude Code command line tools for command work, not global installs.

- Point `TMPDIR` and every frame cache into the workspace because `/tmp` is wiped on a restart and holds only 512 MB.

- Keep no working file in `/tmp` that you cannot recreate in seconds.

## Checkpoint before each long step

- Generate the voiceover once, save it under the episode folder, and never regenerate it to retry a render.

- Transcribe the voiceover and save the captions beside it before you build any scene.

- Save the script, the storyboard, and every sprite path in the episode folder before you start rendering.

- Check that each saved file is larger than zero bytes before you use it because a restart can leave a zero byte file behind.

- Record the last completed step in a short status file in the episode folder so a new session can resume without asking the user what happened.

## Render directly in short bounded runs

- Render long videos yourself in the foreground instead of handing a long render to a background agent that can die mid render.

- Render one scene at a time when a full render takes more than a few minutes so a restart loses at most one scene.

- Join finished scenes with FFmpeg instead of re-rendering the whole video after one scene fails.

- Extract the first and last frames of a rendered file and view them before you report a delivery.

- Allow at most two re-renders of one scene and record the specific fix between them instead of re-rendering blindly.

## Recover after a restart

- List the episode folder first after a restart and mark each file as present, zero bytes, or missing before you regenerate anything.

- Reuse every surviving voiceover, caption file, script, and rendered scene and regenerate only what is missing or zero bytes.

- Re-check the executable bit on helpers in the workspace after a restart and run a helper with `python3` when its executable bit is gone.

- Re-check that each installed tool still runs from its workspace path before you start a new render.

- Tell the user what survived, what was lost, and what you will rebuild before you rebuild it.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Split a long video into per-scene renders and join them when a single render keeps dying.

- Keep the fast PIL and FFmpeg per-frame path for iteration and save the Remotion render for the final pass.

- Confirm the first deliverable with the user before a long build when the brief is large so a restart does not waste a full unscoped render.

## END video/vm_resilient_video_production


## BEGIN video/threejs-realistic-scene-presets

---
name: threejs-realistic-scene-presets
description: Build realistic Three.js scenes for short vertical video with an 11-preset polish stack, honest approximations, demo-versus-story presentation modes, CPU/SwiftShader render budgeting, resumable segment rendering, face-still checks and locked serial assets. Use for programmatic 3D scenes, technique demos and story episodes rendered in headless Chrome.
---

# Three.js Realistic Scene Presets

## The 11-preset polish stack

Apply these as one named preset stack so a scene can be reproduced, compared and
debugged preset by preset. Toggle them individually while developing; ship them
as a stack.

| # | Preset | Implementation | Honest approximation | Render cost | Weakness on a phone |
|---|---|---|---|---|---|
| 1 | Procedural Noise | GLSL value/fbm noise in the fragment shader for surface variation, dirt and breakup | Noise pattern repeats at large scale; keep frequency high and amplitude low | Low | Invisible if too subtle; banding if too strong |
| 2 | Bump Mapping | Perturb normals from a procedural height field or a generated bump texture | No silhouette change; grazing angles expose the flat surface | Low | Reads as texture, not relief, in close-up |
| 3 | Roughness Map | Per-pixel roughness from noise/texture so highlights break up instead of mirroring | Single roughness value per texel; no anisotropy | Low | Wet/glossy differences shrink at small size |
| 4 | Ambient Occlusion | Baked vertex AO, SSAO pass, or contact-shadow discs under objects | SSAO halos and leaks; baked AO cannot react to moving objects | Medium (SSAO) to low (baked) | Corners may just look dirty rather than deep |
| 5 | Directional Shadow | One shadow-casting directional light with a tight shadow camera and PCF soft filtering | Single cascade; edges soften or alias outside the frustum | Medium | Shadow acne/shimmer is very visible in motion |
| 6 | Subsurface Scattering | Wrap lighting plus a backlight/translucency term on skin, wax, leaves | Not true volumetric SSS; no thickness map unless you fake one | Low | Skin can look waxy or sunburned if overdone |
| 7 | Planar Reflection | Mirrored render target for floors, wet asphalt, water, glass | Reflects only what the mirrored camera sees; rough surfaces need blur you may not have | High (scene rendered twice) | Perfect mirror reads fake; dim and tint it |
| 8 | Fresnel Rim | View-angle rim term for edge light on characters and props | Uniform rim ignores local occlusion | Low | Halo look if the rim color fights the scene light |
| 9 | Distance Fog | Linear or exponential fog matched to the background color | Fog color is flat; sky gradients need manual matching | Low | Washes out contrast in the far plane |
| 10 | Emissive Bloom | UnrealBloom-style pass or a cheap two-pass blur composite over emissive areas | Threshold bloom blooms bright diffuse too, not only emissives | Medium to high | Halos around captions and UI if they are in the same pass |
| 11 | ACES Tone Mapping | ACES filmic tone mapping with exposure tuned per scene, sRGB output | Desaturates saturated brand colors; compensate in materials | Low | Reds/oranges shift; check skin tones after enabling |

## Demo mode versus story mode

- Decide the presentation mode before building and state it in the proposal. Approving the technique is not approving the demo presentation layer.

- Demo or tutorial mode may reveal presets one by one with before/after toggles and numbered technique chips or labels. The reveal is the content.

- Story or narrative mode ships fully polished from the first frame to the end: every preset on, no reveal transitions, no technique chips, no labels. Frame-check the start, middle and end for leaked demo furniture before preview.

## Budget the render before committing

- Assume CPU-only headless Chrome with SwiftShader until proven otherwise: no GPU, few cores, limited RAM. A realistic 1080x1920 frame with MSAA can cost many seconds; a 90 second episode is thousands of frames and hours of wall time. Say that up front.

- Time a sample of frames at the target settings first, then estimate the full render from the measured rate. Report frame count, resolution, MSAA level and estimated duration in the message that starts the build.

- Choose resolution honestly. Native 1080x1920 when the sample rate allows it; otherwise render 720x1280 and upscale with a quality filter, and disclose the upscale in the delivery message instead of presenting it as native.

- Keep one render worker when RAM is tight. Parallel workers that swap or die on memory cost more time than they save.

- Render in resumable segments with frames checkpointed into the project folder in batches, plus a progress file with stage, frames done against total, and update time. A VM restart should lose at most one batch, never the episode.

- Check disk headroom before a long render and estimate frames plus master plus preview against it. A full quota blocks renders and even log writes; surface the cleanup choice before building, and delete only agreed intermediates.

## Faces before the long render

- Render face stills for every main character before committing hours to a full render, including a smile close-up. Check for uncanny teeth, a scary or stiff smile, doll-like eyes and faces that blur together between characters.

- Prefer a closed-mouth smile or smirk over a toothy close-up. Fix the face in stills, where it costs minutes, not after the episode render.

- Keep people full body when the story is about people, with distinct faces, hair and wardrobe per character, and varied camera angles instead of one static setup.

## Lock serial assets

- Give every character a fixed ID and lock the face morph, hair, skin tone, height, proportions, signature wardrobe colors and signature props in a reusable asset library. Recurring sets and camera presets live in the same library.

- Keep a written continuity tracker per part: who appeared, what they wore and carried, which sets were used, and which story seeds are planted. Reuse the locked assets every part so identity survives across a long series.

## QC the finished scene

- Extract a contact sheet plus the first and last frames and view them before reporting delivery. Check character consistency across cuts, wardrobe and prop continuity, hands and fingers intersecting props or bodies, wall clocks and signs agreeing with the story time, and captions clear of faces.

- Disclose the compromises in the delivery message: render resolution versus upscale, which presets are approximations (subsurface scattering, ambient occlusion and bloom especially), and any defect that could change approval.

- Score the cut and name the defects behind the score. Fix anything below your quality gate before scheduling unless the user explicitly approves that exact cut.

## Available connectors

- Use your agent's connector and skill search to find other connectors and related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Keep the preset stack in one shared module with per-scene exposure and fog settings, so a new scene starts polished instead of re-deriving the stack.

- Save the demo-mode toggle build beside the story build; the same scene proves the technique in a tutorial and carries a narrative episode without the chips.

## END video/threejs-realistic-scene-presets

## BEGIN publishing/claude_code_account_switch

---
name: claude_code_account_switch
description: Switch the workspace Claude Code install to a different account by verifying logout, capturing the fresh login link from the waiting process, and verifying the new login before resuming work.
---

# Claude Code Account Switch

## Confirm the switch before logging out

- Confirm whether the user wants a different account or a fresh login to the same account before you log anything out. Say plainly that a usage limit belongs to the account, so logging back into the same account does not reset it.

- Use the workspace install of `claude` for every auth command, since a global install does not survive a VM replacement.

- Check the current state first with `claude auth status --json`, and report only whether an account is signed in and its plan type when that is verified. Keep account identifiers out of the reply unless the user needs one to tell accounts apart.

- Pause or checkpoint any build that depends on the signed in account before you log out, and tell the user that work waits until the new login finishes.

## Log out and verify before starting the login

- Run `claude auth logout` only after the user confirms the switch, then run `auth status --json` again and verify the signed out state from its output before you start a login. Never start the login on an unverified logout.

- Start one login process with `claude auth login --claudeai` in a session whose output you can read while it waits and whose input you can still write to. The command prints the authorize link to its output and then waits for the code the user gets after authorizing, so a fire and forget background run leaves the link buried in output nobody reads.

- Read that process output on your first check and send the authorize link to the user in the message that reports the login is ready. Never announce that the link is being fetched and then wait for the process to finish, because the process does not finish until the user authorizes.

- Keep exactly one login process waiting at a time. Starting a second one while the first still waits leaves two live links and no way to know which process a returned code belongs to.

## Recover a missing or dead link at once

- Treat the user asking where the link is as the instruction to read the waiting process output immediately and send the link from it, or to restart the login fresh when no link is there. Never answer that the link is still being fetched without having just checked the output.

- Say plainly when the login process produced no link or has died, verify the signed out state again before blaming the link step, and start one fresh login process. A logout that never completed can leave the login with no usable link to give.

- Never resend a link from an earlier, killed or interrupted login process, and never reuse one from before a VM restart, since the waiting process dies with the machine and its link is dead. Generate a fresh link and say the old one no longer works.

## Finish and verify the new login

- Tell the user to authorize with the account they want to switch to, and that the code shown afterwards goes only into the waiting login process. Pass a code the user supplies to that process exactly once through its input, and never store it, repeat it back or write it into a file, note or log.

- Verify the result with `auth status --json` after the code is accepted before you report the switch done, and name only the verified plan type. When the code is rejected or the process has died, start one fresh login and send its new link instead of asking the user to reuse the same code.

- Resume the paused build only after the verified login, and tell the user the build is running again under the new account. When the build cannot resume, say what state it was left in instead of reporting the switch as the finished task.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Wait for the stated limit reset instead of switching when the reset lands sooner than a switch, a fresh login and a resumed build would.

- Switch accounts between builds rather than during one when the timing is flexible, so no render is paused halfway and no checkpoint recovery is needed.

## END publishing/claude_code_account_switch


## BEGIN publishing/complete_answer_delivery

---
name: complete_answer_delivery
description: Answer status, slate, schedule, audit, insight, news-option and confirmation questions with the full grouped detail and every handed-back attachment in the same message in every chat, relay preview and slate results with their deciding fields instead of a headline and score, list each in-flight build with its own stage, and resolve a short this or schedule-it command to its replied-to item without asking which one.
---

# Complete Answer Delivery

## Put the content in the message itself

- Answer a status, slate, schedule, audit, insight or confirmation question with the full content in that same message, in whichever chat the user asked, including a messaging side chat. A summary line, a score alone or a promise to check is not the answer.

- Reserve a short acknowledgement for starting work the user just ordered. Name what is starting, which item it applies to and what will arrive next, then send the result with its detail when it lands.

- Treat a follow-up asking for the material, the detail, the insight or the advice as a sign the previous message was too thin. Send the complete detail in the next message instead of another summary of it.

## Carry the fields each answer needs

- Present a slate, schedule or slate confirmation as grouped list rows with account, title or material, time and destinations for every item, plus score and preview state when confirming finished work, and name held or empty accounts with the reason. Times without titles, titles without accounts and a line saying everything is scheduled except one account all force a follow-up question.

- Present a build or task status as one row per in-flight item, each with its name, stage, last verified progress or blocker, and the labeled preview or result link when one exists. A collective still building line covering several builds invites a chase for each one.

- Present an audit, insight or advice answer with what was actually checked, the concrete findings, the risk or weakness found, and the specific recommendation or draft reply the user asked for. Do not compress it to one verdict line and wait to be asked for the reasoning.

- Present a confirmation with what was done, where it went, when it takes effect and how it was verified, such as a live link or a checked status. Scheduled, sent and published are different states and the message must say which one holds.

- Label every preview, link and file with its title and format on its own line, so the user never has to ask which item a bare link is.

- Carry every attachment from a handed-back result into the message that relays it. When the result holds an image, file or link that is the evidence or the choice being presented, such as a style comparison sheet, include that attachment in the same message instead of summarizing it away. Never refer to an image or file as already shown when it was not in a message the user received, and check the attachment is present before sending an options list that depends on it.

- Relay a handed-back result by transferring its deciding fields, not by compressing it to a headline and a score. A preview delivery carries title, format and duration, quality score, builder and confirmed model, audio check state, the defect or caveat that could change approval, link expiry when the link expires, and whether it is scheduled, published or still waiting for approval.

- Present news or story options with the summary, hook, verified date and freshness label for each option, plus the proposed slot and any empty baseline slot the worker found. Titles with dates alone do not let the user choose between stories.

## Resolve which item a short command means

- Treat a reply to a preview, link, file, shown item or earlier message as naming that item as the target, even when a newer item arrived after it. Never act on the latest item instead of the replied-to one, and never ask which one when the reply target is present in the message.

- Name the resolved target by title, and by account when it has one, in the first reply, so a wrong target is visible before any scheduling, publishing or rebuild starts.

- Ask one short which-one question before acting when a bare this, schedule it or upload it could match more than one live preview and no reply target settles it. List the candidates by title and account.

- Keep schedule for a slot and publish now as different orders. When the wording shifts from one to the other while work is already running, stop the superseded action, check whether it already created a scheduled post, and cancel that duplicate before reporting the new state.

## Keep detail readable

- Group parallel items under their account or topic and keep each row to the fields above. Detail means the deciding facts are present, not that the message is long.

- State a caveat that changes the decision in the same message, such as audio not checked, a quota queue, a missing destination or a figure that could not be read, with the last verified value beside it.

- End with at most one decision the user still owns, stated as a concrete choice. Do not end a detail answer by asking whether they want the detail.

- Ask an unanswered proposal once as one clear choice, then let it rest. Do not re-ask the same slate or proposal bundled into later status updates, and do not treat silence plus a pivot to new work as approval.

## Available connectors

- Use your agent's connector and skill search to find other connectors and related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Reuse the grouped list from the work itself, such as the checked slate or the build report, instead of rewriting a shorter summary that drops its fields.

- When the full detail is genuinely long, lead with the grouped rows and put the reasoning under them in the same message rather than splitting it across messages the user must chase.

## END publishing/complete_answer_delivery


## BEGIN publishing/dated_news_options

---
name: dated_news_options
description: Present news story options with a verified publication date for each story and a clear new today or still warm label.
---

# Dated News Options

## Verify each story date

- Find the original publication date for each story from a primary or reputable source before you write the option.

- Record the date you verified and the source you used so you can check the list again before you send it.

- Distinguish the day a story was published from the day it was reported shared or discussed again.

- Mark a story as new today only when its verified publication date is today in the user timezone.

- Mark a story as still warm when its verified publication date is recent but not today and say how old it is in days.

- Label any claim you could not verify as unconfirmed and do not present it as a fact in the option.

- Present an unanswered question from the source as unanswered instead of filling the gap with a guess.

## Present the options

- Give each option a short title and the verified publication date in the same line so the date cannot be dropped.

- Add the new today or still warm label next to each date.

- Keep the options to the number the user asked for and order them by the strength of the story.

- State the date in the user timezone and keep the weekday only when you verified it matches the date.

- Add one line on why each story matters for the video so the user can pick by number.

- Do not build a video or generate audio until the user picks an option or asks you to proceed.

## Check the list before you send it

- Read the final list once and check that every option has a date and a freshness label.

- Check each date against the source you recorded and fix any date that came from a share or repost.

- Check that no option uses a date you inferred from a message time or a search result snippet.

- Send the list only when the check passes and keep the verified dates with the pick for the script.

- If a date cannot be verified in time say so in the list instead of guessing a date.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Check the original source or official filing when a secondary report gives a different date and use the earliest verified publication date.

- Drop a story from the list when its date cannot be verified and a stronger dated story is available.

- Ask the user to pick by number only after the dated list is ready so the pick can be recorded with its date.

## END publishing/dated_news_options


## BEGIN publishing/messaging_whatsapp_verification_amendment

---
name: messaging_whatsapp_verification_amendment
description: Verify WhatsApp messages sent through a browser session so a message is never reported sent or delivered without live verification. Use whenever the user asks to send a WhatsApp message.
---

# WhatsApp Send Verification

This skill covers WhatsApp sends made through a browser session, on its own or on top of a general messaging skill. It applies when the user asks the agent to send a WhatsApp message to a named contact and the session may need a login or may contain contacts with the same name.

## Clarify ambiguous replies

- Treat a short reply such as ok or done as ambiguous when it could mean the user sent the message themselves.

- Ask the user to clarify who sent the message when a short reply does not settle it.

## Verify before you report

- Read the conversation after sending and confirm the message appears there with a delivered status before you report it sent.

- Never claim a message was sent or delivered while the session is logged out, a login code is pending, or no delivered status is visible.

- Keep the browser session open until the delivered status is verified or the user tells you to stop.

- If verification fails, tell the user the message is not verified and state what remains unresolved.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Draft the message for the user to copy and send themselves when the browser session cannot be verified.

## END publishing/messaging_whatsapp_verification_amendment


## BEGIN publishing/scheduled_post_changes

---
name: scheduled_post_changes
description: Move or reschedule scheduled posts without touching the wrong series by listing every matching post and confirming the exact post before any change.
---

# Scheduled Post Changes

## Identify the exact post

- List every scheduled post that matches the user request before you change any time.

- Read the series name, episode number, title, account and scheduled time for each matching post.

- Treat an episode number as ambiguous when two series use the same numbers.

- Present the matching posts as a short list and ask the user to pick the exact post when more than one series or title matches.

- Keep the post id for the post the user picks and use only that id for the change.

## Confirm the change scope

- State whether the change moves only the time or also replaces the file or caption.

- Ask the user to confirm the scope when the request could mean either a time move or a file replacement.

- Leave the file and caption unchanged when the user asks for a time move only.

- Show the current time and the new time in the user timezone before you apply the change.

## Apply and verify the move

- Before the first use of `update_scheduled_post`, read its schema from `list-tools` and confirm the user authorized that exact change.

- Do not add `update_scheduled_post` to `ALLOWED_TOOLS` until you have read its schema and the user has authorized that exact change.

- Confirm the exact post, text, media, accounts and schedule with the user before any publishing change.

- Apply the time change to the picked post id only.

- Read the post back after the change and check the series, episode, title and new time.

- List all scheduled posts for the account again when the user reports a different post than expected.

- Correct a move that touched the wrong series at once and report both the wrong post and the corrected post.

## Report the result

- Report the series, episode, title, account and new time for each post you changed.

- Name any matching post you did not change so the user can see the scope.

- Send the direct link or post id when the connector returns one.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Ask the user to pick from the listed posts by number when the match is unclear so the pick is recorded with the series and title.

- Check the full account schedule before a batch move so overlapping series and slots are visible in one list.

## END publishing/scheduled_post_changes


## BEGIN publishing/social_publishing_slate_check_amendment

---
name: social_publishing_slate_check_amendment
description: Check the content slate before suggesting or scheduling social posts, so suggestions check the existing slate, chosen slots are explained with destinations and bound to any date stated in the content, extras are offered at the earliest extra time, and tomorrow gaps are reported with proposed fills.
---

# Content Slate Schedule Check

## Check the current slate first

- Apply this skill whenever you suggest material, fill empty slots, present or confirm what is planned for one or more social accounts, or list the accounts themselves.

- Find the connector that holds the scheduled posts with `muse.connector_search`, read its doc, and list the posts already scheduled or currently publishing for every account in scope before you suggest anything new.

- Cover the target day and the neighbouring days when a topic could repeat across them, such as a launch video scheduled tonight and a suggestion for tomorrow.

- Compare each suggestion against the scheduled titles and topics, work already in production, and posts that ran recently for that account.

- Drop a suggestion that duplicates scheduled or running content unless the user asked for a follow up, and name the collision when you drop it.

- Say plainly when you cannot read the schedule and qualify the suggestions as unchecked instead of presenting a slot as empty.

- State the account you assumed when a request for material does not name one and more than one account is active, or ask which account the user means.

## Choose and explain the slot

- Apply this skill whenever you pick a slot the user did not name, including a bare instruction to schedule a finished post.

- Tell the user the chosen day and time in the report, and say why that slot. Name what occupies the nearer slots for that account, including mirror accounts that are already full when no mirror is added.

- Separate baseline fills from extras. Fill an empty baseline slot with evergreen material stocked ahead, and treat a post the user just commissioned outside that stocked baseline as an extra that can run at the earliest sensible extra time, such as the next morning, on top of the baseline.

- Never park such an extra in a far empty baseline slot days later without first offering the nearer extra time and naming what already runs then. Commit the far slot only when the user picks it.

- State the destination accounts explicitly, including when a post goes to one account only, so the user never has to ask where it will post.

- Extract any date, prices as of date, sale window or deadline stated inside the content itself before choosing the slot. A post that states its figures as of a named day publishes that day, and moving it later means rewriting the stated date and rechecking the figures first, never scheduling it a day late with the old date still in the video.

## Present the slate by account

- Present the slate as a list grouped by account so the user can read it account by account.

- Show the scheduled time in the user timezone beside each scheduled post and keep scheduled posts separate from new suggestions.

- Name every account in scope that has nothing scheduled and nothing suggested, so an empty account is never left for the user to discover.

- Distinguish why an account is empty instead of listing every gap as simply empty. Separate no material exists, a preview or draft is ready but unscheduled, the post is scheduled on some accounts with a mirror missing, and the account is intentionally empty under its cadence. Name the ready material beside an unscheduled gap.

- When you report a day's slate or confirm scheduling for accounts on a daily cadence, check the next day's coverage for every account in the same pass. Present tomorrow's gaps classified the same way as today's, with a brainstormed fill proposed for each gap, so the user approves fills instead of discovering in the evening that most accounts have nothing for tomorrow.

- Carry the full grouped list in the same message that confirms scheduling or answers what is scheduled. Show account, title, time and destination accounts for each post. A summary that everything is scheduled except a few accounts is not the list and forces a follow up.

- Group an account inventory by platform with the account handle or name under each platform, and give the count per platform when the total matters. Do not answer a what accounts question with brand names alone.

- End with the exact accounts and slots that still need a decision from the user.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Offer one strong suggestion per empty account first and add extra options only when the user asks, so approval stays a short pick by account and slot.

- Reuse a scheduled topic for a different account only when the angle is adapted to that account and the reuse is stated in the list.

## END publishing/social_publishing_slate_check_amendment


## BEGIN publishing/social_publishing_slot_count_amendment

---
name: social_publishing_slot_count_amendment
description: Check slot counts whenever you schedule, replace or verify a social post, so scheduling verifies exactly the approved number of posts per account and slot, same day platform upload quota risk is counted before stacking mirrors, and publication is verified instead of assumed from scheduling.
---

# Scheduled Slot Count Check

## Count the slot, not just the post

- Apply this skill whenever you schedule, replace, or verify a scheduled social post.

- List every post already scheduled for the target account and time before you create a new or replacement post, and keep each post id you find.

- Give the scheduling step to one owner only. Never let two parallel workers each create the post for the same account and slot.

- Compare the post ids across every report that comes back for the same slot before you relay any of them. Treat two different post ids claimed as scheduled for one slot as a duplicate until a live list proves otherwise.

## Verify the approved count before reporting

- After creating or replacing a post, list the scheduled posts for that account and time again instead of reading back only the new post id.

- Count the scheduled posts per account and destination at that time. Report the slot as verified only when the count matches what the user approved, which is one post unless the user asked for more.

- Check that the post being replaced reads as canceled in the same list, and that no second scheduled post carries the same title or media at that time.

- Report the kept post id, the account, the time, and the count you found, so the verification claim shows its scope.

## Verify it actually published

- Treat scheduled as a plan, never as published. When you report what runs today or tonight, and at the first check after a slot time, read the live status and permalink for each destination before saying a post is out or due out.

- Count the uploads already made and scheduled on the same platform account that day, including mirror and extra posts, before stacking more posts or a long form video on that account. Warn about a daily upload quota risk and propose spacing or priority order before committing the stack. State an exact quota only when a live source shows it.

- Report a publish failure in one message with what did not publish, the platform cause in plain words, what used the quota or caused the block, the retry or reset time when known, which upcoming posts are affected, and the proposed move. A one line cause that needs two follow up questions is not a failure report.

## Handle a duplicate at once

- Tell the user in the same turn when the count is above what was approved, naming every post id at the slot and whether their title, media, and destinations match.

- Ask which post to keep before canceling one, unless the user has already told you to keep one and remove the rest.

- Cancel only the extra post id, then list the slot again and confirm the kept post is still scheduled and the count is back to the approved number.

- Say plainly when you cannot list the slot, and qualify the result as unverified instead of repeating a worker report as verified.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Record the approved post id in the episode or campaign folder after scheduling, so a later rebuild or replacement starts from the one live id instead of creating a second post.

- Reuse the slot count check for a whole day of scheduled posts before reporting a slate as verified, grouped by account.

## END publishing/social_publishing_slot_count_amendment

## BEGIN publishing/scoped_media_cleanup

---
name: scoped_media_cleanup
description: Delete media from a scheduler or storage service only in the exact batch the user approved, honor a narrowed scope immediately, and verify no scheduled post lost its media. Use before any bulk media cleanup, storage-full swap, or test deletion.
---

# Scoped Media Cleanup

## Agree the batch before deleting

- Inventory the candidates first and present the exact count, total size, age range and selection rule, such as oldest first and not used by any scheduled or published post. Delete nothing until that batch is the one the user approved.

- Treat a test cleanup as the smallest batch that proves the route works. Agree its count with the user, and never let a test grow into a general clear-out.

- Exclude anything a scheduled post still uses, anything recently uploaded that a pending swap may need, and anything whose only copy lives in the service being cleaned. Name what was excluded and why.

- Check storage headroom before uploading a large replacement file, so a full store is found before the swap is promised rather than at upload time. Offer deleting replaced media, upgrading storage, or a smaller file as explicit choices, and never compress away quality silently to fit.

## Honor a narrowed scope at once

- Forward any narrowing instruction, such as not many or test only, to the running cleanup immediately and pause further deletions until the worker confirms the new limit. Acknowledging the limit in chat while the original batch keeps deleting does not honor it. Report how many were already deleted before the stop landed, and resume only under the newly agreed count.

- Never turn one approved cleanup into a standing auto-delete rule. Propose such a rule only as a separate decision, and record it only when the user approves that rule itself.

## Verify and report

- Verify after deletion that no scheduled post lost its media and that the deleted items are actually gone, then report the count, total size freed, remaining storage and what was deliberately kept.

- Explain storage terms in plain words when the user asks, such as the full-quality file queued for publishing against the small preview file, before asking them to choose a cleanup.

## Available connectors

- Use your agent's connector and skill search to find other connectors and related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Delete replaced versions at swap time, once the replacement is verified in the scheduled post, instead of letting superseded masters accumulate until storage blocks an upload.

- Keep a local copy list of what was deleted, with sizes and dates, so a mistaken deletion can be restored from the workspace where a copy exists.

## END publishing/scoped_media_cleanup

# bego-production-skill

> Nama boleh bego, opini jangan. *(The name may be silly, the opinions must not be.)*

**35 agent skills from daily full production** — Instagram, video production, and publishing operations. These are not tutorial examples: they are the working rules an AI agent uses to brainstorm, build, QC, schedule, publish, and audit short-form content every day, cleaned up and generalized so anyone can use them.

## What's inside

| Category | Skills | Covers |
|---|---:|---|
| [Instagram](skills/instagram/) | 13 | audit, caption, carousel, comment, DM, humanize, plan, profile, reel, reply, repurpose, story, viral research |
| [Video production](skills/video/) | 14 | background music, Blender characters, delegated builds, media route checks, motion design, one-take film, serial gates, Three.js realistic scene presets, brief/QC/style checks, narration timing, preview delivery, VM-resilient production |
| [Publishing & ops](skills/publishing/) | 8 | account switching, complete-answer delivery, dated news options, message-send verification, scheduled-post changes, scoped media cleanup, slate and slot-count checks |

How the skills chain together in production is described in [`examples/`](examples/README.md).

## Install

Clone, then manually copy the skill folders you want into your agent's skills folder:

```bash
git clone https://github.com/andri-andreal/bego-production-skill.git
cd bego-production-skill
# copy all 35 skills
cp -r skills/instagram/* skills/video/* skills/publishing/* ~/.claude/skills/
# or copy just some, e.g.:
cp -r skills/instagram/ig-reel skills/video/video_preflight_qc ~/.claude/skills/
```

Adjust `~/.claude/skills/` to wherever your agent loads skills from.

No filesystem skills support? Paste [`prompts/clone-all-skills.md`](prompts/clone-all-skills.md) to your agent instead — it recreates every skill from the appendix.

Each skill is a folder with a `SKILL.md` (YAML frontmatter `name` + `description` with trigger conditions), plus scripts/assets where the skill needs them. That format works with Muse and other agents that read the same convention; adapt paths/tool names to your setup and keep the rules.

## Catalog

### Instagram (13)

| Skill | What it does |
|---|---|
| [`ig-audit`](skills/instagram/ig-audit/SKILL.md) | Post-mortem on what the user has already posted - which reels actually worked, why, and what to stop making. Use when the user pastes their Instagram insights or past posts and asks "what's working", "why did this flop", "read my analytics", "audit my content", or wants to know what to do more of. |
| [`ig-caption`](skills/instagram/ig-caption/SKILL.md) | Write the Instagram caption - the line that survives the "... more" cut, the body, the single ask, the search terms and up to five hashtags - and lint it before it goes out. Use when the user says "write the caption", "caption this", "what do I put in the description", has a reel or a carousel ready and needs the text, or asks about hashtags. |
| [`ig-carousel`](skills/instagram/ig-carousel/SKILL.md) | Build an Instagram carousel - the cover that earns the swipe, slide-by-slide copy, and the 1080x1350 files to upload. Use when the user says "carousel", "slides", "swipe post", "turn this into a carousel", or has a list-shaped or step-shaped idea that would die as a single image. |
| [`ig-comment`](skills/instagram/ig-comment/SKILL.md) | Write comments on other people's Instagram posts and reels that read as a person with an opinion, not a bot. Use when the user pastes a post or a reel and wants a comment, says "comment on this", "engage with this", "what do I say here", or wants a batch for their daily engagement round. |
| [`ig-dm`](skills/instagram/ig-dm/SKILL.md) | Write Instagram DMs that get replies - the keyword delivery, the first message to someone who engaged, the collab pitch, and the two follow-ups. Use when the user says "DM this person", "what do I send them", "outreach message", "how do I follow up", "pitch this brand", or is reaching out to someone specific. |
| [`ig-human`](skills/instagram/ig-human/SKILL.md) | Strip the machine fingerprint out of any draft - em dashes, AI slop words, invisible watermark characters - and score it against a five-check detection panel before it goes out. Use whenever text needs to sound human, when the user says humanize, "does this sound like AI", "remove the em dashes", "de-slop this", "this sounds like ChatGPT", or before any caption, script, comment, reply or DM is shown to the user. |
| [`ig-plan`](skills/instagram/ig-plan/SKILL.md) | Build the week on Instagram - what to post, which format, when, and who to engage with. Use when the user says "plan my week", "what should I post", "content calendar", "I have nothing to post about", or wants a posting schedule and an engagement list. |
| [`ig-profile`](skills/instagram/ig-profile/SKILL.md) | Score an Instagram profile out of 100 against a 12-part rubric and rewrite the parts that lose points - name field, bio, link, highlights, pinned three, grid. Use when the user says "optimize my profile", "fix my bio", "score my Instagram", "why don't people follow me", or pastes their profile and asks how it reads. |
| [`ig-reel`](skills/instagram/ig-reel/SKILL.md) | Write an Instagram Reel from a raw idea - hook options off 26 formulas, the spoken script, the on-screen text, and a timed beat sheet - in the user's own voice and scored before they shoot it. Use whenever the user wants a Reel, a short-form video script, a hook, a voiceover, "make a reel about X", "what should I say in this video", or is about to record and does not have the first line yet. |
| [`ig-reply`](skills/instagram/ig-reply/SKILL.md) | Handle the comments under the user's own reels and posts - draft replies to the ones worth answering, sorted by which ones are. Use when the user pastes their comments, says "reply to these", "handle my comments", "someone said X on my reel", or is dealing with a critic, a hater or a lead in the comments. |
| [`ig-repurpose`](skills/instagram/ig-repurpose/SKILL.md) | Turn one long asset - a YouTube video, podcast, livestream, newsletter, blog post or client call - into a week of reels and carousels. Use when the user says "repurpose this", "turn this into reels", "I have a video/podcast/ transcript", "cut this up", or pastes something long and wants it on Instagram. |
| [`ig-story`](skills/instagram/ig-story/SKILL.md) | Write the day's Instagram Stories - the frame-by-frame sequence, which stickers to use where, and the one that moves people into the DMs. Use when the user says "stories", "what do I post on my story", "story sequence", "poll idea", "I have nothing to story about", or wants to sell something without making a post about it. |
| [`ig-viral`](skills/instagram/ig-viral/SKILL.md) | Go and find the reels that are actually working right now in the user's niche, rank them by how far each beat its own account, name the hook formula each one used, and turn that into a swipe file they can shoot from. Use when the user says "find viral videos", "what's working right now", "what are people posting in my niche", "reverse engineer this account", "build me a swipe file", "why is this reel doing numbers", or asks what to make next and has no evidence to answer with. |

### Video production (14)

| Skill | What it does |
|---|---|
| [`background-music`](skills/video/background-music/SKILL.md) | Generate and mix royalty-free background music (BGM) for short videos — procedural synth bed in calm, horror, upbeat, pixel/chiptune, tech, or cinematic mood, ducked under voice-over with ffmpeg. Use when a video needs background music, a music bed, horror ambience, or chiptune backing and no licensed track is supplied. No API key, no downloads, stdlib Python only. |
| [`blender-character-workflow`](skills/video/blender-character-workflow/SKILL.md) | Create or repair editable Blender characters from character reference art. Covers nine-view references, reference alignment, face and hair shaping, multi-view validation, and optional extension to full body and rigging. Use for recreating anime-style characters, building complete faces, and delivering character project files. Not for generating standalone 2D portraits or for unrelated Blender scenes. |
| [`delegated_video_builds`](skills/video/delegated_video_builds/SKILL.md) | Delegate video rendering to the named builder, verify it actually ran, checkpoint frames resumably, estimate heavy renders, check disk headroom and the builder usage limit, separate requested from confirmed models, and report builder, quota and status without being chased. |
| [`generated_media_route_check`](skills/video/generated_media_route_check/SKILL.md) | Check an AI video, photo-to-video or 3D animation route can actually run before promising it, separate a named language model from its coding harness and from a video generator, get approval for any different route, and name the verified builder on delivery. |
| [`motion-design-animation`](skills/video/motion-design-animation/SKILL.md) | Professional programmatic character animation and motion design — 12 Principles, rigging/FK/IK, walk/run cycles, lip sync, cinematography, 17 motions, 19 expressions, visual quality gate. Use for any character animation, video, or motion-design task. |
| [`one-take`](skills/video/one-take/SKILL.md) | Make short motion films as ONE continuous take on the PIL pipeline — one virtual camera over one world, every beat growing out of the one before, 180-degree-shutter motion blur, and an oracle that measures continuity before a human watches. Use for tech-news videos and any narrated explainer where the current card-stack format reads like a slideshow. Not for long-form edits or multi-scene dramas. |
| [`serial_episode_sample_gate`](skills/video/serial_episode_sample_gate/SKILL.md) | Gate a new video series or new visual style on an approved part 1 sample with a real story synopsis, natural pacing, personal character build, introductions on first meeting, a narrator budget and an audited voiceover duration, before building the remaining parts. |
| [`threejs-realistic-scene-presets`](skills/video/threejs-realistic-scene-presets/SKILL.md) | Build realistic Three.js scenes for short vertical video with an 11-preset polish stack, honest approximations, demo-versus-story presentation modes, CPU/SwiftShader render budgeting, resumable segment rendering, face-still checks and locked serial assets. Use for programmatic 3D scenes, technique demos and story episodes rendered in headless Chrome. |
| [`video_brief_conformance_check`](skills/video/video_brief_conformance_check/SKILL.md) | Turn a video brief into checkable specs for clip count, format, duration, template type, named subjects and their official logos, item type, caption placement, overlay layout and stability, narrative proportion, comparable-video research, ranking reveal, scoring popup and basis claims, and demo-versus-story presentation layers, then verify the finished cut against them before sending the preview. |
| [`video_narration_timing`](skills/video/video_narration_timing/SKILL.md) | Align narration to visuals in fixed duration videos and add narration to an existing dialogue video without covering the original conversation. |
| [`video_preflight_qc`](skills/video/video_preflight_qc/SKILL.md) | Check footage provenance, official versus fan sources, segment relevance, demonstrated central event, real footage over labelled substitutes, face stills for realistic people, real result proof in promo videos, repeated scenes, script pronunciation, date claims and quality score before rendering or scheduling a short video so wrong footage and low quality cuts are caught before the user sees them. |
| [`video_preview_delivery`](skills/video/video_preview_delivery/SKILL.md) | Deliver a finished video preview as a labeled playable link in the same message as the done report, and explain plainly when an upload approval timeout blocks the link. |
| [`video_style_verification`](skills/video/video_style_verification/SKILL.md) | Present visual style options with exact gallery names and contrasting example images, verify a named style is visibly present across a finished video, and audit in-flight or scheduled videos when the style rule changes. |
| [`vm_resilient_video_production`](skills/video/vm_resilient_video_production/SKILL.md) | Build long videos on a VM that can restart at any time so work survives, installs stay in place, and renders finish. |

### Publishing & ops (8)

| Skill | What it does |
|---|---|
| [`claude_code_account_switch`](skills/publishing/claude_code_account_switch/SKILL.md) | Switch the workspace Claude Code install to a different account by verifying logout, capturing the fresh login link from the waiting process, and verifying the new login before resuming work. |
| [`complete_answer_delivery`](skills/publishing/complete_answer_delivery/SKILL.md) | Answer status, slate, schedule, audit, insight, news-option and confirmation questions with the full grouped detail and every handed-back attachment in the same message in every chat, relay preview and slate results with their deciding fields instead of a headline and score, list each in-flight build with its own stage, and resolve a short this or schedule-it command to its replied-to item without asking which one. |
| [`dated_news_options`](skills/publishing/dated_news_options/SKILL.md) | Present news story options with a verified publication date for each story and a clear new today or still warm label. |
| [`messaging_whatsapp_verification_amendment`](skills/publishing/messaging_whatsapp_verification_amendment/SKILL.md) | Verify WhatsApp messages sent through a browser session so a message is never reported sent or delivered without live verification. Use whenever the user asks to send a WhatsApp message. |
| [`scheduled_post_changes`](skills/publishing/scheduled_post_changes/SKILL.md) | Move or reschedule scheduled posts without touching the wrong series by listing every matching post and confirming the exact post before any change. |
| [`scoped_media_cleanup`](skills/publishing/scoped_media_cleanup/SKILL.md) | Delete media from a scheduler or storage service only in the exact batch the user approved, honor a narrowed scope immediately, and verify no scheduled post lost its media. Use before any bulk media cleanup, storage-full swap, or test deletion. |
| [`social_publishing_slate_check_amendment`](skills/publishing/social_publishing_slate_check_amendment/SKILL.md) | Check the content slate before suggesting or scheduling social posts, so suggestions check the existing slate, chosen slots are explained with destinations and bound to any date stated in the content, extras are offered at the earliest extra time, and tomorrow gaps are reported with proposed fills. |
| [`social_publishing_slot_count_amendment`](skills/publishing/social_publishing_slot_count_amendment/SKILL.md) | Check slot counts whenever you schedule, replace or verify a social post, so scheduling verifies exactly the approved number of posts per account and slot, same day platform upload quota risk is counted before stacking mirrors, and publication is verified instead of assumed from scheduling. |

## Notes

- **Generic by design.** Brand names, handles, account IDs, voice IDs, and local paths from the original production setup were replaced with placeholders (`your brand`, `<workspace>`, …). Fill in your own.
- **Privacy check.** Before pushing a new skill added from daily production, manually check it for brand handles, account/voice IDs, emails, tokens, and local absolute paths so private data cannot leak by accident.
- **Heavy skills.** `motion-design-animation` ships source + research + templates only (no `node_modules`, caches, or rendered media) — run `npm install` inside it. Its `research/sources.md` records third-party licenses (e.g. Remotion's commercial license); check before commercial use.
- **Attribution.** `blender-character-workflow` is adapted from an upstream MIT project; its original `LICENSE` is preserved in its folder. `one-take` is an in-house implementation inspired by continuous-take filmmaking.
- **Validation.** Every `SKILL.md` should have `name` + `description` frontmatter; check manually when adding a skill.

## License

[MIT](LICENSE) — use it, including commercially; keep the copyright notice. Third-party components keep their own licenses as noted above.

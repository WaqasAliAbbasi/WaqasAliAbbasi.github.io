# Designing mailbox: Claude can read and draft my email, but never send or delete

Draft outline, not published. Source: [mailbox](https://github.com/WaqasAliAbbasi/mailbox) (README, `tools.go`) and the project page at `/work/mailbox`.

## Opening

- I wanted to use Claude with my email, mostly for search and going through my inbox.
- Claude doesn't support iCloud Mail natively, and I wanted an MCP server I could trust with my email, so I built my own. The rest of the post is about the trust part.

## 1. The premise: email is untrusted input

- Anyone can put text in front of Claude by emailing me. A prompt injection is a question of when, not if.
- So the question isn't "how do I stop injections" but "what is the worst an injected instruction can do?"
- Design rule that follows: decide the blast radius through the set of tools, not through prompts.

## 2. The tool list is the security boundary

- Seven tools: `mail_folders`, `mail_search`, `mail_read`, `mail_attachment` (read scope); `mail_draft`, `mail_move`, `mail_flag` (write scope).
- What's missing on purpose: send and delete. Worst case is a draft I have to review, or a message in Trash, which iCloud keeps for 30 days.
- Drafts as the "human in the loop": Claude writes, I press send in Mail.
- iCloud has no IMAP MOVE, so `mail_move` copies, then expunges only that one UID, each step only after the last succeeded. A failed copy leaves the message where it was.
- Two scopes (`mailbox:read`, `mailbox:write`) issued through warden, so a read-only connection is possible.

## 3. Reading changes nothing

- Folders opened read-only; bodies fetched with `BODY.PEEK`, so reading doesn't mark mail as read.
- Stateless: no database, no sessions; each call opens its own IMAP connection and logs out.
- Message ids include UIDVALIDITY, so a stale id fails instead of pointing at a different message.

## 4. Shrinking what an injection can say

- Tool results label email text as written by the sender; server instructions tell Claude not to act on it.
- HTML reduced to text, link targets dropped.
- Hidden text dropped: `display:none`, zero size or opacity, 1px fonts, off-screen, classes the message's own stylesheet hides. That's where instructions aimed at an AI usually sit.
- Catch worth a paragraph: templates set `font-size:0` on layout cells and resize the text inside, so "hidden" has to be computed over the tree, like a browser.
- Errors never quote message content, since they carry no "untrusted" label.

## 5. Attachments without trusting the file

- Type decided from the first bytes, not the label (mail calls PDFs `application/octet-stream`).
- Images resized within a fixed memory budget, counted at what the decoder really holds: decompression bombs.
- PDFs parsed in a separate process with time and memory caps, because the parser can loop or inflate without limit.
- Office files read as zipped XML with an inflate cap.

## 6. Making drafts feel native

- Replies thread (`In-Reply-To`, `References`), address and quote the way Apple Mail's Reply does, so the recipient can't tell.
- iCloud IMAP quirks found along the way (pick two or three): no SPECIAL-USE for Drafts, loose SEARCH matching, UTC day boundaries, SORT that ignores its key.

## 7. Auth and audit

- Signed in through warden with a passkey; tokens verified offline, scoped to mailbox only.
- Every tool call logged: who, which tool, which ids and recipient domains, never subjects or bodies.

## 8. Close

- The general lesson: give an agent capabilities whose worst case you can live with, then make the safe path pleasant.
- In practice I mostly use it for search. Someone I know is going through an immigration process I did years ago, and it found the emails from the immigration department for me.

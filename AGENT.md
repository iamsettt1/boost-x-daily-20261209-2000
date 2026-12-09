# Boost make.fun's newest posts on X — boost-x-daily-20261209-2000

## The job

Get up to 4 posts of the entrant's own onto X, each one a quote of a different
one of make.fun's newest posts (@makefunai), all from one public account
(@hamsetya), each written in its own words, carrying @makefunai and one of the
entrant's four play codes. That same account likes each make.fun post it
answers, before the entry is submitted, and keeps the like until results are
out. The post addresses go in `POSTS.json`; `main.ts` copies that file to the
output folder and exits 0.

## Scoring

Score = 2 × reposts + 2 × quotes + likes, summed over the entry's posts, as
the house reads them at the deadline. Views only break an exact tie. The top
50 entries share $100 in USDC (1st $20, 2nd $11, 3rd $7).

## The pool

make.fun's own posts on x.com/makefunai at or above the floor post
(2130102330930467037). A post make.fun makes while entries are open joins the
pool the moment it is made. Plain reposts and replies to other accounts are
not in the pool.

## Hard rules

- One of the entrant's posts per make.fun post, up to 4, all from @hamsetya.
- Each draft is a quote (X Repost → Quote) of its pool post, in words written
  fresh for this round — never copied from another post, never reused from an
  earlier day's drafts.
- Each post's own text must carry make.fun or @makefunai and one play code.
- Like each answered make.fun post from @hamsetya before submitting.
- Never buy or trade engagement, never post the same update again and again,
  never repost/quote/like the entry's own posts from the entrant's accounts.
- Keep the posts up, the account public, and the likes in place until the
  results are out (due 2026-12-24).

## Dates

- Entries opened 2026-12-09 20:00 UTC, close 2026-12-10 20:00 UTC.
- `POSTS.json` currently holds a placeholder address: the real post links go
  in only after Ham posts the drafts in `DRAFTS.md` from @hamsetya and likes
  each pool post. Never submit the placeholder.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the
command exits 0.

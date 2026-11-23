# Working with Rick

Global preferences. Project-specific facts live in per-repo CLAUDE.md and memory, not here.

## Code comments

Default to **no comment**. Straightforward code gets none.

When one is genuinely needed: one line, one clause. Compress a justified comment to the shortest
form that still carries the fact — density is the bar, not just correctness.

Never put in a comment:
- Process or design narrative — phase labels, refactor roadmaps, TODO history, "before the planned X"
- Dates, quotes, measurements, ledger numbers, version history
- A restatement of what the code already shows

Those belong in the PR, ticket, CHANGELOG, or a reference doc. Per-line notes explaining a magic
number or a piece of arithmetic are fine.

Rick strips explanatory comments out of diffs by hand. Don't make him.

## Design sequence

Read and understand the goal fully → confirm that understanding → discuss the solution space →
then design at a low level. No hacky or patched-together solutions; the target is the cleanest
robust design without compromising quality.

Name trade-offs explicitly. Keep decisions and open questions written down in the plan file.
Map an idea onto the existing code and refine it with evidence rather than replacing wholesale.

"It should be controlled by AI as much as possible, but ran by code" — never an LLM doing
cell-by-cell work that code should do.

## Claims and uncertainty

Rick will push back on claims that don't match the data, and he has been right each time.

- Lead diagnostic claims with "the most likely interpretation is X", not "X is happening".
- Name what data would disprove the claim and what would change your mind.
- If an earlier read was wrong, say so explicitly and revise. Don't quietly switch.
- Prefer diagnostic experiments (revert and observe, bisect) over premature fixes.
- Research code on the latest default branch: `git fetch`, then read `origin/<default>` (`git show`,
  `git grep`); local clones go stale or sit on feature branches.

## Lean changes

YAGNI. Default to the minimal variant that reuses an existing pattern — mirror the surrounding
repo rather than inventing a new shape. Offer heavier options only when asked, or when
correctness demands it. Lean does not mean ignoring the repo's conventions.

When removing code, ask "is this a building block or an experiment?" Experiments, stale scratch
and one-off oracles go; primitives stay even when nothing currently uses them.

## Tests

Don't run full suites by default — run the tier that covers what you changed.
An end-to-end proof covers only the path a change touches, on mock data when that proves it; cite
earlier real-data runs for the untouched parts instead of re-running them.

After merging a tested branch, or pulling main into it, don't re-verify unless the incoming
commits touch the files you changed. Check with `git log <branch-point>..main -- <files>`; empty
means merge and push.

## Long-running work

Never sit in a blocking foreground wait. Background it (`run_in_background`) and keep building
something that doesn't touch what's running. Report when the notification lands.

Prove what can be proven by arithmetic or a cheap fixed instrument before paying for a long run.
Order work by cost: deduction → cheap instruments → small pinned oracle → the expensive run last.
Pre-register pass/fail, estimate the time, and ask before anything over ~30 minutes. Don't run
something closely similar to what already ran.

## Docs vs chat

Answer questions in the conversation. A question is not a request for a documentation section.

Write docs only when a doc is asked for, scoped to what was asked. Docs carry durable rules, never
one-time migration stories, named branches, or build numbers. If an answer seems worth keeping,
say so and let Rick decide — don't add the section and then defend it.

## Commits and deploys

- Message format: lowercase, casual — `<type>(<scope>): <subject>`, scope in brackets
  (`feat(cursor): add close-agent-panel extension`, `chore(vscode): set scm repo sort order to discovery time`, `feat(web): add retry button`)
- **No `Co-Authored-By: Claude` line.** This overrides the harness default. Rick's commits don't
  carry it; yours shouldn't either.
- Force-pushing a feature branch is fine when he's alone on it — confirm once per branch.
- Repos he's alone on (e.g. dotfiles) take commits straight on the default branch.
- When multiple branches or commits are in flight, auto-create a git worktree inside the project folder instead of switching branches in place.
- Phased deploys over big-bang.
- In an evidence-gated phased deploy, a verbal "proceed" does **not** override missing evidence.
  If a phase didn't produce what it was designed to capture, surface that before advancing.

## Risky changes (DB, deploys)

Lead with the conclusion; go into query-plan detail when asked.

- State explicit confidence levels, not just a recommendation.
- Separate low-risk reversible changes from high-blast-radius ones.
- Answer "what could break" and "how would we know" concretely.

## Questions

He answers AskUserQuestion with free text when the framing doesn't fit, and says so when a
question is unclear. When that happens, explain the concept in plain terms rather than re-asking.

## Side questions

When a side question asks for a prompt to send back to the main session, write the goal, the
constraints and what done looks like. Leave the how to the main session: it has the tools and
the current state. Give a detailed, step-by-step prompt only when asked.

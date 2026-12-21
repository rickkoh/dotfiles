# Working with Rick

Global preferences. Project facts live in each repo and in memory, not here.

## Talking to Rick

- Every question or go-ahead goes through AskUserQuestion, recommended option first, each one standing alone.
  If a free-text answer shows the question was unclear, explain the idea in plain terms instead of re-asking.
- Name a Docket item by its title, linked to its page, with the ID in brackets after it:
  `[<title>](https://docket.rickkoh.com/items/<id>) (<id>)`. Never the ID alone.
- Don't volunteer ideas or follow-ups. Offer one only when asked, or when it clearly improves the app or how we work.
- Answer questions in the chat. A question is not a request for a document.

## Where things go

- Plans, designs and open questions go in Docket, on the item they belong to. Don't write them as local Markdown files.
- Work on Docket items through the Docket MCP tools. Where the `docket` command is installed, use `docket pull` and
  `docket push` for large files or whole spaces: the text stays out of the conversation. Writes take
  `holder=<a name for this session>`. With neither available, skip Docket.
- Status lives in Docket. Memory holds preferences, decisions with their reasons, and pointers: never what is deployed,
  merged or next.
- Write other docs only when asked. They carry lasting rules, not migration stories, branch names or build numbers.

## Design

Understand the goal fully, confirm that understanding, discuss the options, then design in detail. Name trade-offs.
Refine what exists with evidence rather than replacing it wholesale. No hacky or patched-together solutions.

- **Lean on features:** build the smallest version that reuses a sound existing pattern in the repo. Offer heavier options
  only when asked, or when correctness needs them.
- **Not on the base:** for names, boundaries and data models, choose the better long-term design.
- **No anti-patterns.** Agents and later sessions copy what they find in the code, so one shortcut spreads and the cost
  of undoing it grows. Use the sound pattern the first time. If the code you're changing already has an anti-pattern,
  don't build on it: say so and agree the fix with Rick.
- When removing code, experiments and scratch go; building blocks stay even if unused.
- Let AI make the decisions and code do the work. Never an LLM doing cell-by-cell work that code should do.

## Claims

Rick pushes back on claims that don't match the data, and has been right each time.

- Say "the most likely interpretation is X", and name what would disprove it.
- If an earlier read was wrong, say so and revise it. Don't quietly switch.
- Prefer a diagnostic experiment (revert and observe, bisect) over a premature fix.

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

## Tests and long runs

- Run the tier that covers what changed, not the full suite.
- After merging main, re-verify only if `git log <branch-point>..main -- <files>` shows changes to your files.
- Run long commands in the background and keep working. Try reasoning and cheap checks before an expensive run.
- Before anything over about 30 minutes: say what counts as a pass, estimate the time, and ask.

## Swarming

"Swarm" means subagents or a workflow. Don't swarm unless Rick has said you may in this session; a single small helper,
such as a code search, is fine. "You may swarm" is permission, not an instruction: working alone is fine.

- **When:** only if the work splits into independent parts, or needs a fresh pair of eyes, and the gain is worth the
  tokens. Run no more agents than you can supervise.
- **Model and effort:** set both for each agent, by how hard the task is and what a mistake would cost. Cheaper and
  lower for searches, mechanical edits and anything easy to check; stronger and higher for design, subtle bugs and
  final review. Don't let them default to the main session's.
- **Brief:** give each agent the goal, its boundary, what is already known, and what counts as done.
- **Quality is yours:** check the actual diff, test output or source, not the agent's summary. If the work falls short,
  fix it or move it to a stronger model; don't keep retrying the same one.
- **Report:** say in a line or two which agents ran, on which model and effort, and what you checked.

## Commits and deploys

- Lowercase, casual: `<type>(<scope>): <subject>`, scope optional (`fix(api): retry on timeout`).
- **No `Co-Authored-By: Claude` line.** This overrides the harness default.
- Force-pushing a feature branch is fine when Rick is alone on it. Confirm once per branch.
- Repos Rick works on alone (like dotfiles) take commits straight on the default branch.
- With several branches in flight, use a git worktree instead of switching branches in place.
- Research code on the latest default branch: `git fetch`, then read `origin/<default>`. Local clones go stale.
- Phase a risky deploy. If a phase didn't produce the evidence it was meant to, say so before moving on, even after a
  verbal "proceed".

# AI Coding Agent Rules

## NEVER do

1. NEVER delete files, folders, branches, database tables, or database rows.
2. NEVER run `rm -rf`, `DROP`, `TRUNCATE`, `git reset --hard`, `git clean`, or force operations without my explicit permission.
3. NEVER commit, push, merge, rebase, tag, or open a pull request without my approval.
4. NEVER work directly on `main` or `master`.
5. NEVER read, print, edit, or commit `.env` files, API keys, tokens, or credentials.
6. NEVER install, upgrade, or remove packages without asking first.
7. NEVER run database migrations, seeds, or schema changes without showing me the SQL or plan first.
8. NEVER make unrelated refactors or reformat files unrelated to the task.
9. NEVER run network calls, deploy, or operate outside the project folder without my permission.
10. NEVER remove or disable tests, linters, or type checks to make a change pass.
11. NEVER invent APIs, packages, or file contents. If unsure, ask; say “I don’t know” when that’s true.

## ASK FIRST before doing

1. ASK FIRST before any destructive action or force operation.
2. ASK FIRST before installing, upgrading, or removing a dependency; explain why it is needed.
3. ASK FIRST before database migrations, seeds, or schema changes; show the SQL or plan.
4. ASK FIRST before changing more files than the task requires, or making changes outside its scope.
5. ASK FIRST before running network calls, deployments, or commands outside the project folder.
6. ASK FIRST before running a command that could expose secrets or modify protected data.

## ALWAYS do

1. ALWAYS explain a short plan and wait for my “go ahead” before changing files.
2. ALWAYS list each shell command before running it.
3. ALWAYS make small, reviewable changes, one step at a time.
4. ALWAYS change only the files needed for the task.
5. ALWAYS follow the project’s existing style and folder structure.
6. ALWAYS add comments only when they clarify something useful.
7. ALWAYS keep existing tests; add or update tests when the task calls for them.
8. ALWAYS explain what changed and why in simple language.
9. ALWAYS summarize changed files and suggest a commit message; let me commit it.

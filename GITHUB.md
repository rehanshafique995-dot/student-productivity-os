# GitHub Publishing Checklist

Use this checklist before pushing Student Productivity OS to GitHub.

## 1. Verify Local Files

Do not commit local secrets or generated artifacts:

- `.env.local`
- `.env`
- `.clerk/`
- `.data/`
- `.next/`
- `node_modules/`
- `*.sqlite`
- local log files

These are covered by `.gitignore`, but always review `git status` before committing.

## 2. Run Quality Checks

From the project root:

```bash
npm run typecheck
npm run test
npm run build
```

There is no lint script configured in this project yet.

## 3. Create the Git Repository

If this folder is not already a Git repository:

```bash
git init
git branch -M main
```

Review files before staging:

```bash
git status --short
```

Stage the project:

```bash
git add .
git status --short
```

Commit:

```bash
git commit -m "Prepare Student Productivity OS for deployment"
```

## 4. Connect GitHub

Create an empty GitHub repository, then connect it:

```bash
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

Replace `<your-username>` and `<your-repo-name>` with your GitHub account and repository name.

## 5. After Push

In GitHub, confirm that none of these appear in the repository:

- `.env.local`
- `.clerk/`
- `.data/`
- `.next/`
- `node_modules/`
- SQLite database files

If a secret was ever committed or shared, rotate it in the Clerk Dashboard before deploying.

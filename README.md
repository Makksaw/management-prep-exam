# Management ACS104 exam prep

A static study site for the KdG **The Company: Management** exam. It is a Create React App (React + TypeScript) with no login and no server. Progress stays in the browser.

The question bank starts from the photographed 20-question mock and adds practice questions written from the course slides. Theory is rewritten from those slides, not pasted from them. Open `docs-outline.md` for the chapter map and `TODO-check-with-teacher.md` for the points that are still ambiguous.

## Run it

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm test
npm run build
```

`npm test` checks the answer parser, the mock-exam arithmetic, the random drills, and the shape of a 20-question paper. `npm run build` writes a static `build/` folder.

## What is on the site

- **Mock exam.** The official 20, in order, or a mixed 20 with the same shape (statement tables, calculations, multi-select, true/false, matching, Scrum). No feedback until you submit. Optional timer, default 120 minutes.
- **Practice.** Filter by topic and question type. Feedback after each answer. Hints where a question has one.
- **Drills.** New numbers for ratios, the time index, percentage change, FTE, straight-line depreciation, corporate tax, EBITDA, balance-sheet events, and a year-end close.
- **Mistakes.** A miss stays until it is answered correctly twice in a row.
- **Formula cards** and a one-page formula sheet.
- **Theory, glossary, search.** Each chapter links into practice.

Unverified questions wear a badge. Notes on medium or low confidence appear after you answer.

## Add a question

1. Open `src/data/generated.ts` (or, only for a real mock item, `src/data/questions.seed.json`).
2. Follow the `Question` type in `src/types.ts`.
3. Set `"verified": false` unless the item is from the photographed mock and has been checked.
4. Point `theoryLink` at a page in `src/data/docs.ts`.
5. If the answer is a number, compute it in code and add an assertion in `src/lib/checker.test.ts` or `src/lib/generators.test.ts`. Do not type a calculated result by hand and hope.

Numeric answers accept `1.93` and `1,93`, and they ignore thousands separators.

## Deploy on Vercel

Connect this repository in Vercel and leave the framework as Create React App. `vercel.json` already sets the build:

- Install: `npm install`
- Build: `npm run build`
- Output: `build`
- Node.js 22, from `engines` in `package.json`

Routes such as `/exam` and `/docs/governance` are rewritten to `index.html`, so a refresh on any page still loads the app. Do not commit `node_modules` or `build`. Both are gitignored.

Git is not set up in this folder. Create React App would normally initialise a repository; that was removed so you can do it yourself.

## Stack

Create React App 5, React 19, TypeScript, React Router 6, Tailwind CSS. Content lives in `src/data`. Progress key: `acs104-prep-v1` in `localStorage`.

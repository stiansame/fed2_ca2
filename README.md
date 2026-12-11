# 💩 Frontend Shitposting (FEDS)

Social media front end for the Noroff *JavaScript 2* course assignment. Users register, log in, post, comment, react and follow each other through the Noroff Social API v2. The site is plain HTML and JavaScript with Tailwind CSS.

For *Portfolio 2* the project was improved based on the examiner's feedback, and the post cards and feed layout got a redesign on top. The graded version is kept as it was, so both can be compared.

| Before | After |
| ------ | ----- |
| ![Feed on the graded site](readme/before-feed.jpg) | ![Feed on the improved site](readme/after-feed.jpg) |

| Version | Live site | Code |
| ------- | --------- | ---- |
| Improved (`main`) | [fed2-ca2-frontend-shitposting-v2](https://fed2-ca2-frontend-shitposting-v2.netlify.app/) | [main](https://github.com/stiansame/fed2_ca2) |
| Graded (`innlevert`) | [noroffsocialfrontendshitposting](https://noroffsocialfrontendshitposting.netlify.app/) | [innlevert](https://github.com/stiansame/fed2_ca2/tree/innlevert) |

[All changes since grading](https://github.com/stiansame/fed2_ca2/compare/innlevert...main) · [Project board on Trello](https://trello.com/b/IkASqxI9/ca-js2-tasks)

## 🛠️ Stack

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org/)
[![Prettier](https://img.shields.io/badge/Prettier-1A2B34?style=for-the-badge&logo=prettier&logoColor=F7B93E)](https://prettier.io/)
[![Netlify](https://img.shields.io/badge/Netlify-0F172A?style=for-the-badge&logo=netlify&logoColor=00C7B7)](https://www.netlify.com/)

No framework. The JavaScript is split into ES modules (`js/api`, `js/posts`, `js/comments`, `js/profile`, `js/user`, `js/utility`), and Tailwind CSS 3.4 builds `css/style.css`. Hosted on Netlify.

## 🚀 Run locally

```sh
git clone https://github.com/stiansame/fed2_ca2.git
cd fed2_ca2
npm install
```

Open the folder with a local server, for example the Live Server extension in VS Code. The pages use ES modules, so opening an HTML file straight from the file system will not work. `npm run dev` rebuilds `css/style.css` while you work, `npm run build` makes a minified one, and `npm run lint` runs ESLint. You need a Noroff account (`@noroff.no` or `@stud.noroff.no`) to register and log in.

## 🌐 Deployment

Netlify publishes the repository root, with the built `css/style.css` committed. The improved site builds from `main`, and the graded site builds from the `innlevert-live` branch, which points to the graded commit (tag `innlevert`).

## ✨ Features

**Required**

- [x] A user with a `@noroff.no` or `@stud.noroff.no` e-mail can register a profile.
- [x] A registered user can log in.
- [x] View, filter and search the post feed.
- [x] View a single post by ID.
- [x] Create, update and delete a post.

**Optional**

- [x] Comment on a post, and reply to or delete a comment.
- [x] Edit profile avatar and banner.
- [x] Follow and unfollow a profile.
- [x] React to a post, with the heart and counter showing if you have liked it.

**🔔 Bells & Whistles 🎵**

- [x] Profile page for every user, linked from posts and comments.
- [x] Clickable tags that show all posts with the same tag.
- [x] Hover boxes with the names of followers and following.
- [x] Feed loads 12 posts at a time, with a "Load more" button.
- [x] Skeleton cards while loading, and an empty state when nothing is found.
- [x] Back-to-top button on long pages.

## 📝 Feedback and improvements

The examiner's feedback was about code quality: missing JSDoc and six lint points. Every point is fixed, and lint is now enforced on every commit. Documenting the code turned up several bugs, which are fixed too, and on top of that I fixed the accessibility errors WAVE reported and redesigned the post cards. Each row has the feedback or reason, what I did and a link to the change.

| Improvement | Feedback or reason | What I did | Commit |
| ----------- | ------------------ | ---------- | ------ |
| **1.** JSDoc on all functions | <sub>"You are missing JSDoc documentation comments in your code."</sub> | <sub>Every exported function has JSDoc with a description, typed parameters and a typed return value. `eslint-plugin-jsdoc` fails the lint if one is missing.</sub> | [5dca685](https://github.com/stiansame/fed2_ca2/commit/5dca685c7260fa10eb7910fce3bcde7998113eef) |
| **2.** Excessive empty lines | <sub>"There are too many consecutive empty lines in your code."</sub> | <sub>Removed the extra blank lines, and the `no-multiple-empty-lines` rule keeps them out.</sub> | [2205ac4](https://github.com/stiansame/fed2_ca2/commit/2205ac41e8df50a2527dd94caa546dc5dee23478) |
| **3.** Prefer `const` | <sub>"You're using let instead of const for a variable that doesn't change."</sub> | <sub>Changed every `let` that is never reassigned to `const`, enforced by `prefer-const`.</sub> | [2205ac4](https://github.com/stiansame/fed2_ca2/commit/2205ac41e8df50a2527dd94caa546dc5dee23478) |
| **4.** Unused expressions | <sub>"You have expressions that don't affect the program state."</sub> | <sub>Rewrote ternaries used only for their side effects, such as `following ? a() : b()`, as plain `if` statements, enforced by `no-unused-expressions`.</sub> | [2205ac4](https://github.com/stiansame/fed2_ca2/commit/2205ac41e8df50a2527dd94caa546dc5dee23478) |
| **5.** Consistent return | <sub>"A function should either always return a value or never return at all."</sub> | <sub>Every function now either always returns a value or never does, enforced by `consistent-return`.</sub> | [2205ac4](https://github.com/stiansame/fed2_ca2/commit/2205ac41e8df50a2527dd94caa546dc5dee23478) |
| **6.** Prefer template literals | <sub>"You're using string concatenation instead of template literals."</sub> | <sub>Replaced string concatenation with template literals, enforced by `prefer-template`.</sub> | [2205ac4](https://github.com/stiansame/fed2_ca2/commit/2205ac41e8df50a2527dd94caa546dc5dee23478) |
| **7.** Trailing whitespace | <sub>"There are trailing spaces at the end of some lines in your code."</sub> | <sub>Removed it everywhere, enforced by `no-trailing-spaces` and Prettier.</sub> | [2205ac4](https://github.com/stiansame/fed2_ca2/commit/2205ac41e8df50a2527dd94caa546dc5dee23478) |
| **8.** Lint enforced on every commit | <sub>*Not from the feedback.* Fixing the code once does not stop the same problems from coming back.</sub> | <sub>ESLint and Prettier are set up with the rules above, and a Husky pre-commit hook runs both through lint-staged, so a commit with lint errors is stopped. Two unused files were deleted.</sub> | [2205ac4](https://github.com/stiansame/fed2_ca2/commit/2205ac41e8df50a2527dd94caa546dc5dee23478) |
| **9.** Bugs found on the way | <sub>*Not from the feedback.* Documenting every function showed code that did not do what it said.</sub> | <sub>The follow button no longer stacks a new click handler on every refresh. Deleting a post or comment now checks the response and shows an error if it fails, and the single post page reads the logged-in user correctly after a refresh. Comment and reply forms no longer send duplicate requests, all user text is escaped before it is shown (XSS), and a password that was committed in the code is removed.</sub> | [2205ac4](https://github.com/stiansame/fed2_ca2/commit/2205ac41e8df50a2527dd94caa546dc5dee23478)<br>[5dca685](https://github.com/stiansame/fed2_ca2/commit/5dca685c7260fa10eb7910fce3bcde7998113eef) |
| **10.** Accessibility: WAVE errors and contrast | <sub>*Not from the feedback.* WAVE found 15 errors and 1 contrast error on the feed, and 1 error and 3 contrast errors on the profile.</sub> | <sub>Icon buttons got accessible names, form fields got labels and avatars got alt text. Headings no longer skip levels, modals are labelled by their heading, and white text on grey was darkened to pass WCAG AA. WAVE and axe now report 0 errors on all pages.</sub> | [5e2ee12](https://github.com/stiansame/fed2_ca2/commit/5e2ee12710a8fc4b7a04fe75f05ee1a4c2f5396c) |
| **11.** New post cards and feed layout | <sub>*Not from the feedback.* The feed showed one large card at a time next to a sidebar, and the profile used different card code.</sub> | <sub>One card builder is shared by the feed and the profile, in the same 1–3 column grid, and the search and filter bar is sticky across the full width. Cards zoom the image on hover (off with reduced motion), show skeleton cards while loading and an empty state when nothing is found. The feed loads 12 posts at a time, so every row is full.</sub> | [0a0de6c](https://github.com/stiansame/fed2_ca2/commit/0a0de6ce593cef8e51ef8fa3012754cb4c12b777) |

## 📊 Measurements

Lighthouse (mobile, median of 3 runs) and WAVE, on the graded site and on the improved site. P = performance, A = accessibility, BP = best practices. The feed and profile were measured logged in as a test user. After was measured on 9 December 2026.

| Page | Before: P / A / BP / SEO | Before: WAVE errors | After: P / A / BP / SEO | After: WAVE errors |
| ---- | ------------------------ | ------------------- | ----------------------- | ------------------ |
| Login | 99 / 100 / 100 / 100 | 0 | 99 / 100 / 100 / 100 | 0 |
| Feed | 100 / 85 / 100 / 100 | 15 | 100 / 100 / 100 / 100 | 0 |
| Profile | 100 / 86 / 100 / 100 | 1 | 96 / 100 / 100 / 100 | 0 |

Profile performance dropped from 100 to 96, probably because the profile posts now also fetch author and reaction data for the new cards. The login WAVE result after was measured on a local build of the same code.

## 📚 Credits

- **Icons:** [Feather Icons](https://feathericons.com/) 4.29, MIT License.
- **CSS:** [Tailwind CSS](https://tailwindcss.com/) 3.4, MIT License. No web fonts are loaded; the text uses Tailwind's default system font stack.
- **API:** [Noroff Social API v2](https://docs.noroff.dev/docs/v2/social/posts).
- **Code quality:** [ESLint](https://eslint.org/), [eslint-plugin-jsdoc](https://github.com/gajus/eslint-plugin-jsdoc), [Prettier](https://prettier.io/), [Husky](https://typicode.github.io/husky/) and [lint-staged](https://github.com/lint-staged/lint-staged).
- **Measurements:** [Google Lighthouse](https://developer.chrome.com/docs/lighthouse/overview), [WebAIM WAVE](https://wave.webaim.org/) and [axe-core](https://github.com/dequelabs/axe-core).
- **Images:** the post images are AI-generated, as stated in the site footer.

## 🤝 Contributing

Personal school project, so contributions are not wanted. Feel free to clone the repo, but please work in your own branch and do not merge into this one.

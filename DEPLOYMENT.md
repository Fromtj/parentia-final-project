# Deployment (GitHub → Vercel)

Do not deploy without the project owner's approval.

1. Create an empty GitHub repository (no README).
2. In the project folder:
   ```bash
   git remote add origin https://github.com/<user>/parentia.git
   git push -u origin --all
   ```
3. Vercel → **Add New → Project** → import the repository.
4. Keep the detected settings: framework Next.js, install `npm ci` or default, build `npm run build`,
   root directory `./`. Node.js 22. No environment variables.
5. **Deploy**.
6. Check `/` redirects to a locale, `/ru` and `/en` pages, a detail URL, the language switch,
   demo sign-in, role switch and `/dashboard` while signed out.

Every pull request then gets a preview URL; `main` is production.

# DevOps Learning Hub

My personal DevOps & Linux learning repository and interactive handbook.

- **Live site (GitHub Pages):** https://sumit-joy.github.io/devops/
- **Local HTML page:** open `index.html` directly in any browser (double-click it — no server needed).
- **Original Linux handbook PDF:** [`handbook/linux-infrastructure-handbook.pdf`](handbook/linux-infrastructure-handbook.pdf)

## What is inside

- **24 handbook modules** covering your Linux & Infrastructure Administration handbook: filesystem, commands, permissions, systemd, storage/LVM, apt/dnf, kernel patching, Qualys remediation, Nginx, PHP-FPM, MySQL, Tomcat, Node.js/PM2, networking/Netplan, TLS, SELinux/firewalld, logging/cron, caching, KVM/libvirt, migrations, troubleshooting playbooks, and audit cheat sheets.
- **25 practice questions & answers** with flashcard mode and mastered tracking.
- **Revision checklist & glossary** with interactive checkboxes.
- **My Learning Log** — your own personal timeline of everything new you learn.

All progress checkboxes and browser-added entries are saved in your browser's `localStorage`. Command blocks have one-click Copy buttons, and the site has dark/light themes and works completely offline.

## How to update your learning whenever you learn something new

### Way 1 — Add it in the page, then export to GitHub (easiest)
1. Open `index.html` (locally or on GitHub Pages) and click **+ Log New Learning**.
2. Fill in the title, category, notes, commands, and any mistakes you fixed, then click **Save Learning**.
3. In **My Learning Log**, click **Export learning-log.js (for GitHub)**. This downloads an updated `learning-log.js` containing **all** your entries (old + new).
4. Put that downloaded file into this repo, replacing the old `learning-log.js`:
   - **On GitHub website:** open `learning-log.js` → click the pencil (Edit) icon → paste the full contents of your downloaded file → click **Commit changes**. (Or use **Add file → Upload files** and upload `learning-log.js` to overwrite it.)
   - **On your computer (PowerShell):**
     ```powershell
     cd "C:\Users\SUMIT RAI\Desktop\devops"
     git add .
     git commit -m "Update learning log"
     git push
     ```
   GitHub Pages updates automatically within a minute or two.

### Way 2 — Edit `learning-log.js` directly on GitHub
1. Open `learning-log.js` in this repository on GitHub and click **Edit**.
2. Copy an existing entry block `{ ... }`, paste it into the list, change its `"id"` (must be unique), `"date"`, `"title"`, `"category"`, `"tags"`, `"notes"`, and `"commands"`.
3. Click **Commit changes**.

### Way 3 — Log directly in Markdown files
You can also keep free-form markdown notes (for example `notes/docker.md` or `notes/kubernetes.md`) in folders and push them with `git add .`, `git commit`, `git push`. Your HTML hub stays clean and focused on the handbook + learning log.

## Repository structure

```text
devops/
├── index.html                              # Interactive learning hub (open locally or via GitHub Pages)
├── handbook-data.js                        # Structured content from all 24 handbook chapters
├── learning-log.js                         # Your personal learning entries (edit or export this)
├── handbook/
│   └── linux-infrastructure-handbook.pdf   # Original 22-page PDF handbook
├── .nojekyll                               # Ensures GitHub Pages serves files directly
└── README.md
```

## Safety reminder

Never commit passwords, private keys (`.pem`, `.key`), tokens, or `.env` files to this repository.
Golden rule from your handbook: **Inspect → Plan → Back up → Change → Verify → Document.**

# Deploying to Hostinger over SSH

This theme auto-deploys to your Hostinger WordPress whenever you push to the `main` branch
of its GitHub repository. There is also a manual `deploy.sh` for one-off pushes.

## 1. Turn on SSH at Hostinger

1. Log in to **hPanel**.
2. Go to **Websites > Manage > Advanced > SSH Access** (on some plans: **Hosting > Manage > SSH Access**).
3. Note the **IP address**, **port** (often `65002`), and **username** (looks like `u123456789`).
4. If SSH is off, switch it on.

## 2. Create a deploy key

On your own computer:

```bash
ssh-keygen -t ed25519 -C "marca-deploy" -f ~/.ssh/marca_deploy
```

- Add the **public** key (`~/.ssh/marca_deploy.pub`) in hPanel under **SSH Access > Manage SSH keys > Import SSH key**.
- Keep the **private** key (`~/.ssh/marca_deploy`) for the GitHub secret below. Never commit it.

Test the connection (replace the values):

```bash
ssh -p 65002 -i ~/.ssh/marca_deploy u123456789@YOUR_IP
```

Find your theme path on the server, for example:

```
domains/marcafashion.nl/public_html/wp-content/themes/marca-fashion/
```

(Use a path **relative to the SSH home**, with a trailing slash. Create the `marca-fashion`
folder once: `mkdir -p domains/<your-domain>/public_html/wp-content/themes/marca-fashion`.)

## 3. Add the GitHub repository secrets

In your GitHub repo: **Settings > Secrets and variables > Actions > New repository secret**.
Add:

| Secret | Example | What it is |
| --- | --- | --- |
| `SSH_HOST` | `123.45.67.89` | Hostinger SSH IP |
| `SSH_USER` | `u123456789` | Hostinger SSH username |
| `SSH_PORT` | `65002` | Hostinger SSH port |
| `SSH_KEY` | *(paste the private key)* | Contents of `~/.ssh/marca_deploy` |
| `DEPLOY_PATH` | `domains/marcafashion.nl/public_html/wp-content/themes/marca-fashion/` | Theme folder on the server (trailing slash) |

## 4. Push

```bash
git add -A
git commit -m "Update theme"
git push origin main
```

The **Deploy theme to Hostinger** workflow (`.github/workflows/deploy.yml`) runs `rsync` over
SSH and copies the theme into `DEPLOY_PATH`. You can also run it by hand from the
**Actions** tab (**Run workflow**). While you work, every push deploys automatically.

> `rsync --delete` mirrors the folder: files you remove locally are removed on the server
> too (inside the theme folder only). Docs, `.git`, `.github`, `node_modules` and `deploy.sh`
> are excluded from the upload.

## Manual deploy (no GitHub)

```bash
SSH_HOST=123.45.67.89 \
SSH_USER=u123456789 \
SSH_PORT=65002 \
DEPLOY_PATH='domains/marcafashion.nl/public_html/wp-content/themes/marca-fashion/' \
./deploy.sh
```

## Continuing in another Claude Code account

1. Create a new GitHub repository from this folder (it is already a clean theme root):

   ```bash
   cd marca-fashion-wp
   git init && git add -A && git commit -m "Marca Fashion theme"
   git branch -M main
   git remote add origin https://github.com/<you>/marca-fashion-theme.git
   git push -u origin main
   ```

2. Open the folder in VS Code and connect the new Claude Code account to that repo.
3. Add the five secrets above and push, the Action deploys to Hostinger from then on.

## Troubleshooting

- **Permission denied (publickey)**: the public key is not imported in hPanel, or `SSH_KEY`
  is not the matching private key (include the full `-----BEGIN...-----END-----` block).
- **rsync: command not found on the server**: Hostinger shared hosting includes rsync; if a
  plan lacks it, use the SFTP deploy method instead (ask and this can be swapped in).
- **Theme not visible**: make sure `DEPLOY_PATH` ends in `/marca-fashion/` and that the
  folder contains `style.css` after deploy, then activate it under **Appearance > Themes**.

# Login / Sign Up Form

Simple login and signup form with client-side validation. No backend required.

## Run locally

Open `index.html` in your browser, or use a simple server:

```bash
# Python (built-in)
python -m http.server 8000

# Then open http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a new repo on GitHub
2. Push these files to the repo
3. Go to **Settings → Pages**
4. Under "Source", select **Deploy from a branch**
5. Choose `main` branch and `/ (root)` folder
6. Save — your form will be live at `https://yourusername.github.io/repo-name/`

## Validation

- **Login**: Email format, password required (min 6 chars)
- **Sign Up**: Name (min 2 chars), valid email, password (min 6 chars), password match

# 💌 Date Invitation Site

A cute & cheeky date invitation page. Hosted on GitHub Pages — no server needed.

## How to use

### 1. Add their name
Open `index.html` and find this line:
```html
<span class="name">YOUR_NAME</span>
```
Replace `YOUR_NAME` with their actual name. Done.

### 2. Deploy to GitHub Pages

```bash
# Create a new repo on GitHub, then:
git init
git add .
git commit -m "shoot your shot"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

Then go to your repo → **Settings** → **Pages** → set source to `main` branch → Save.

Your site will be live at:
```
https://YOUR_USERNAME.github.io/YOUR_REPO/
```

### 3. Send them the link and wait nervously.

---

## Files

| File | What it does |
|------|-------------|
| `index.html` | The page structure |
| `style.css` | All the pretty styling |
| `script.js` | The "No" button that runs away + confetti |

## Customising

- **Change the messages** when they keep clicking No → edit the `noMessages` array in `script.js`
- **Change colours** → edit the CSS variables at the top of `style.css`
- **Change the copy** → everything is in `index.html`, it's pretty readable

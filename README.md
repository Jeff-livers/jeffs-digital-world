# [jeffsdigitalworld.com](https://jeffsdigitalworld.com/)

Built with [Eleventy](https://www.11ty.dev/). Edited with [Pages CMS](https://app.pagescms.org).

## Run it on your computer

```
npm install
npm start
```

Then open http://localhost:8080. `npm run build` makes the finished site in `_site/`.

## Add something in Pages CMS

1. Go to https://app.pagescms.org and open this repo.
2. Click **Things I made**, then add a new entry.
3. Fill in the title and upload a thumbnail. Everything else is optional.
4. Add tags like Projects, Web art or Videos. Every tag gets a filter button on the homepage.
5. Click **Save**. The site rebuilds by itself in a minute or two.

Images: keep them under about 500 KB, roughly 1200px wide.

## Where things live

- `src/items/`: one file per thing on the homepage
- `src/_data/friends.json`: the Friends page
- `src/about.md`: the About page
- `src/style.css`: all the styles

## Heads up

Always `git pull` before editing on your computer, because the CMS commits to GitHub.

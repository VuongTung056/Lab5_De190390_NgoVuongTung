# Lab5 FER - React Router Quiz App

This repository contains a Vite + React project for Lab 5 (FER) demonstrating React Router v6 and react-bootstrap.

Setup

1. Install dependencies:

```bash
npm install
```

2. Install the required packages if you didn't run the above (explicit):

```bash
npm install react-router-dom react-bootstrap bootstrap
```

3. Start dev server:

```bash
npm run dev
```

Images

Place the required images into `public/images/` with the following filenames:

- slide1.jpg
- slide2.jpg
- slide3.jpg
- event-1.jpg
- event-2.jpg
- event-3.jpg
- event-4.jpg
- event-5.jpg
- event-6.jpg
- event-7.jpg
- event-8.jpg

You can also add your own GIF files in `public/images/` and use them by referencing `/images/your-file.gif` in the app. For example, if you have `public/images/custom.gif`, use `/images/custom.gif`.

The app expects those files to be available at `/images/...`.

Files of interest

- [src/App.jsx](src/App.jsx) - Router and routes
- [src/components/NavBar.jsx](src/components/NavBar.jsx) - Navigation
- [src/pages/Home.jsx](src/pages/Home.jsx) - Carousel slideshow
- [src/pages/News.jsx](src/pages/News.jsx) - News list
- [src/pages/NewsItem.jsx](src/pages/NewsItem.jsx) - News card
- [src/pages/Quiz.jsx](src/pages/Quiz.jsx) - Quiz page
- [src/pages/QuizItem.jsx](src/pages/QuizItem.jsx) - Single question component
- [src/pages/Contact.jsx](src/pages/Contact.jsx) - Contact form
- [src/pages/About.jsx](src/pages/About.jsx) - About page

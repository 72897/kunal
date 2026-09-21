# Web basics playground

Seven small pages from when I learned HTML, CSS and JavaScript, each about one browser feature.

## The problem it solves

Each browser feature is easy to read about and harder to use well. Every page here takes one of them and handles the parts that tutorials skip, such as errors, empty states and reloads.

**What users run into**

- Examples work once and break when the network fails
- Forms lose everything after a reload
- Demo pages ignore phones

## Features

- **Tasks** (`local.html`): local storage with edit, finish, filter and undo
- **Posts** (`httpreq.html`): fetch with search, pages, comments and error messages
- **Battery** (`battery.html`): Battery Status API, with a message where the browser has none
- **Map** (`map.html`): your position on a map
- **Survey** (`project3.html`): a form that keeps a draft, counts the answered questions and saves the answers as a file
- **Landing page** (`project2.html`) and **restaurant** (`restaurant.html`): layout practice

## Built with

- HTML, CSS and JavaScript, no libraries

## Run it locally

```bash
git clone https://github.com/72897/kunal.git
cd kunal
npx serve .
```

Then open the address it prints. There is nothing to install or build.

## Author

Kunal Singh, [github.com/72897](https://github.com/72897)

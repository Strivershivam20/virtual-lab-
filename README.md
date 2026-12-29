# WaterLab: Water hardness & ion exchange

An interactive virtual chemistry lab. Learners measure the hardness of water by EDTA titration, soften it with an ion exchange resin, and measure it again. Available in English and Hindi.

![WaterLab screenshot](docs/screenshot.png)

## Features

- 11 guided steps with animated glassware
- A new water sample on every run, so the answer changes each time
- Learners choose 1.0 mL or 0.1 mL additions and record the endpoint themselves; an overshot titration must be repeated
- Two readings for each water sample
- A calculation sheet that checks answers and gives hints
- A 5-question quiz
- Safety notes
- English / हिंदी switch, voice guide, and phone-friendly layout

## Run it

Open `index.html` in a modern browser. Nothing to install, and it works offline.

## Publish it with GitHub Pages

1. Create a repository and upload everything in this folder, with `index.html` at the top level.
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, then select `main` and `/ (root)`, and save.
4. GitHub shows the link to your live lab on the same page after a short wait.

## Files

| Path | Contents |
| --- | --- |
| `index.html` | Page structure and lab drawing (SVG) |
| `css/style.css` | Styles |
| `js/app.js` | Text in both languages, experiment, calculation and quiz |
| `js/audio-data.js` | Recorded English voice and water sound |
| `docs/` | Screenshots |

## Notes

- This is a teaching simulation. Volumes, colours and readings are modelled.
- The Hindi voice uses the voice installed on the learner's device. If there is none, the on-screen text still guides them.

---

## हिंदी में

यह पानी की कठोरता नापने की वर्चुअल लैब है। चलाने के लिए `index.html` खोलें; कुछ इंस्टॉल नहीं करना है। भाषा बदलने के लिए ऊपर **हिंदी** बटन दबाएँ।

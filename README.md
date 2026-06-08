# MAJU Hub - The Underworld

A stylized single-page web app that simulates a student social/hustle platform for MAJU students. It includes a login overlay, profile area, social feed, hustle marketplace, and custom logo upload support.

## Features

- Login overlay with username and semester selection
- Animated floating background elements
- Main app dashboard with:
  - header with custom logo upload
  - user profile card
  - social feed section
  - hustle market section
- Modal forms for posting and joining as a hustler
- Responsive styling for smaller screens
- Performance-friendly CSS and visual polish

## Files

- `index.html` - app structure and page markup
- `styles.css` - all layout, header, login, and section styling
- `script.js` - interactive behavior, login flow, post rendering, and logo upload logic
- `sw.js` - service worker stub for offline support or progressive enhancement
- `MAJU hub.png` - header logo asset

## Usage

1. Open `index.html` in a browser.
2. Enter an underworld name and choose a semester.
3. Click **Enter The Underworld** to reveal the app interface.
4. Use the header logo upload to replace the app icon.
5. Navigate between **Social Feed** and **Hustle Market**.

## Local Development

- No build tools are required.
- Serve the folder with a static server or open `index.html` directly.

Example using Python:

```bash
cd "c:\Users\Documents\Desktop\Project\AICT_PRJECT"
python -m http.server 5500
```

Then open `http://localhost:5500` in the browser.

## Notes

- The Microsoft login button is a simulated fallback in the current implementation.
- The app is designed as a demo/student project rather than a production service.

## License

This project is provided as-is for learning and demonstration purposes.

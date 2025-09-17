# 🌱 EcoLens - Environmental Impact Scanner

A simple web app that analyzes the environmental impact of everyday items from photos using Google Cloud Vision API.

## Features

- 📸 **Photo Upload**: Drag & drop or click to upload images
- 🔍 **Object Recognition**: Uses Google Cloud Vision API to identify items
- 📊 **Impact Analysis**: Shows environmental impact score, carbon footprint, and recyclability
- 💡 **Sustainability Tips**: Provides actionable advice for eco-friendly choices
- 📱 **Responsive Design**: Works on desktop and mobile devices

## Demo

The app currently includes a simulated analysis for demonstration purposes. To use real Google Cloud Vision API:

1. Get a Google Cloud API key
2. Uncomment the Vision API code in `script.js`
3. Replace `YOUR_GOOGLE_CLOUD_API_KEY` with your actual API key

## Setup

1. Clone or download this repository
2. Open `index.html` in a web browser
3. For production use, serve the files through a web server

## File Structure

```
ecolens/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Environmental Database

The app includes data for common items:
- Plastic bottles, aluminum cans, paper cups
- Glass bottles, cardboard boxes, plastic bags
- Metal cans, styrofoam, newspapers, batteries

Each item includes:
- Impact score (eco-friendly, moderate, harmful)
- Carbon footprint estimate
- Recyclability information
- Sustainability tips

## Technologies Used

- HTML5
- CSS3 (with modern features like flexbox and grid)
- Vanilla JavaScript
- Google Cloud Vision API (for production)
- Responsive design principles

## Future Enhancements

- Real-time camera integration
- Expanded environmental database
- Carbon footprint calculator
- Social sharing features
- Multi-language support

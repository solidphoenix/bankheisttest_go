# Opioid Dosage Converter

A modern, professional web application for converting opioid dosages across different medications and routes of administration.

## Features

### Comprehensive Opioid Database
- **12 Common Opioids**: Morphine, Oxycodone, Hydrocodone, Hydromorphone, Fentanyl, Methadone, Codeine, Tramadol, Oxymorphone, Buprenorphine, Tapentadol, and Meperidine
- **Multiple Routes of Administration (ROA)**:
  - PO (Oral)
  - IV (Intravenous)
  - SC (Subcutaneous)
  - IM (Intramuscular)
  - TD (Transdermal)
  - SL (Sublingual)
  - PR (Rectal)

### Advanced Conversion Features
- **MME (Morphine Milligram Equivalent) Calculations**: All conversions are based on standardized MME factors
- **Duration-Based Sorting**: Results automatically sorted from longest to shortest duration of action
- **ROA-Specific Calculations**: Different bioavailability factors for each route of administration
- **Pharmacokinetic Data**: Includes onset time, peak effect, and duration for each medication

### Modern Design
- **Gradient Backgrounds**: Beautiful purple gradient design
- **Smooth Animations**: Card slide-in animations and hover effects
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Cards**: Hover effects and visual feedback
- **Professional Typography**: Inter font family for clean, modern look

### Clinical Features
- **Medical Disclaimer**: Prominent safety information
- **Clinical Considerations**: Warnings about patient-specific factors
- **Special Notes**: Drug-specific warnings (e.g., methadone's complex dosing, buprenorphine's ceiling effect)
- **Color-Coded Results**: Input medication highlighted in green

## Usage

1. Open `index.html` in any modern web browser
2. Select the source opioid medication
3. Enter the dose (in mg)
4. Select the route of administration
5. Click "Calculate Equivalent Doses"
6. View all equivalent doses sorted by duration of action

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients, animations, and flexbox/grid layouts
- **Vanilla JavaScript**: No dependencies, pure JavaScript for calculations
- **Google Fonts**: Inter font family

### Conversion Algorithm
1. Convert input dose to MME using medication and ROA-specific factors
2. Calculate equivalent doses for all available medication/ROA combinations
3. Sort results by duration of action (longest to shortest)
4. Display with comprehensive pharmacokinetic information

### Browser Support
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with ES6 support

## Medical Disclaimer

This calculator is for **educational and reference purposes only**. Opioid conversions are complex and should be performed by qualified healthcare professionals. Individual patient factors, tolerance, and clinical circumstances must be considered. Always consult current clinical guidelines and exercise clinical judgment.

## How to Run Locally

Simply open the `index.html` file in your web browser, or run a local server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js
npx http-server

# Then navigate to http://localhost:8000
```

## Key Features Breakdown

### Opioid Data Structure
Each opioid includes:
- Drug name
- MME conversion factors for each ROA
- Duration of action (immediate and extended release)
- Onset time
- Peak effect time
- Special clinical notes

### Sorting Algorithm
Results are automatically sorted by duration of action:
- **Longest duration first**: Buprenorphine TD (7 days), Methadone (24 hrs)
- **Shortest duration last**: Fentanyl IV (2 hrs), Meperidine (3 hrs)

## License

This project is open source and available for educational purposes.

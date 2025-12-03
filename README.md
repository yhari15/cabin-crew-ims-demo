# In-Flight Medical Services - Cabin Crew App

Medical dashboard for cabin crew to manage passenger health during flights.

## Features

### Three Main Sections:

1. **Patient List**
   - View all passengers with medical data
   - Real-time vital signs monitoring
   - Status indicators (Normal, Monitor, Alert)
   - Detailed patient medical records
   - Click any passenger to view full vitals and history
   - Emergency alerts highlighted in red

2. **Interactive Playbook**
   - Step-by-step emergency procedures
   - Searchable medical protocols
   - Procedures for:
     - Cardiac Arrest / Chest Pain
     - Respiratory Distress / Asthma
     - Allergic Reaction / Anaphylaxis
     - Seizures
     - Hypoglycemia (Low Blood Sugar)
   - Critical steps highlighted
   - Progress tracking for each procedure
   - Quick access to ground medical team

3. **Inventory Management**
   - Track medical equipment and supplies
   - Monitor stock levels
   - Expiry date tracking
   - Categories:
     - Emergency Equipment (AED, etc.)
     - Medications
     - First Aid supplies
     - Oxygen & Breathing equipment
     - Monitoring Devices
   - Alert system for low stock items
   - Mark items as used
   - Request restocking

## Technology Stack

- React 18
- Material-UI (MUI)
- Vite

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5174` (or 5173 if not in use)

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Deployment

### Deploy to Vercel (Recommended - Free)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Follow the prompts and your app will be live!

Alternatively:
- Connect your GitHub repository to Vercel
- Push your code and Vercel will auto-deploy

### Deploy to Netlify (Free Alternative)

1. Build the project:
   ```bash
   npm run build
   ```

2. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

3. Deploy:
   ```bash
   netlify deploy --prod --dir=dist
   ```

## Usage

### Patient Monitoring
1. Navigate to "Patient List" tab
2. Click on any passenger card to view detailed vitals
3. Alert status passengers are highlighted in red
4. Contact medical team button available for emergencies

### Using Playbooks
1. Go to "Interactive Playbook" tab
2. Search for symptoms or condition
3. Click on relevant playbook
4. Follow step-by-step instructions
5. Mark each step as completed
6. Critical steps are highlighted

### Managing Inventory
1. Select "Inventory" tab
2. View all medical equipment and supplies
3. Search or filter by category
4. Click items to see details
5. Mark items as used when utilized
6. Request restocking for low items

## Mock Data

The app includes realistic mock data for:
- 5 passengers with various medical conditions
- 10 inventory items across different categories
- 5 comprehensive medical playbooks
- Real-time vital signs

## Demo Flight

- Flight Number: AA202
- Route: Chicago (ORD) → Miami (MIA)
- 1 Active Emergency (David Chen, Seat 8D - Respiratory Distress)

## Note

This is a prototype with simulated data for demonstration purposes. Perfect for client presentations and user testing.

## Features Highlights

- ✅ Responsive design (works on tablets and desktops)
- ✅ Real-time alerts and notifications
- ✅ Professional medical interface
- ✅ Intuitive navigation
- ✅ Comprehensive emergency procedures
- ✅ Complete inventory tracking
- ✅ Patient privacy considerations (HIPAA-style data handling)

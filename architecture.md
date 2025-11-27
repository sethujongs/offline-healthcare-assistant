
## 3. ARCHITECTURE.md
```markdown
# System Architecture

## Overview
┌─────────────────┐ ┌──────────────────┐ ┌─────────────────┐
│ Frontend │ │ JavaScript │ │ Local │
│ (Browser) │◄──►│ AI Engine │◄──►│ Database │
│ │ │ │ │ │
│ - HTML UI │ │ - Symptom │ │ - IndexedDB │
│ - CSS Styles │ │ Analysis │ │ - LocalStorage │
│ - JavaScript │ │ - Triage Engine │ │ - Session │
│ Controller │ │ - Health KB │ │ Storage │
└─────────────────┘ └──────────────────┘ └─────────────────┘

## Components

### Frontend Layer
- **index.html**: Main application interface
- **dashboard.html**: Analytics and reporting
- **styles.css**: Responsive styling
- **app.js**: Application controller and UI logic

### AI Engine Layer
- **health-ai.js**: Core medical intelligence
  - SymptomAnalyzer: Natural language processing
  - TriageEngine: Risk assessment
  - KnowledgeBase: Medical database
  - LocalStorage: Data persistence

### Data Layer
- **IndexedDB**: Patient records and sessions
- **LocalStorage**: Settings and cache
- **Session Storage**: Temporary data

## Data Flow
1. User inputs symptoms via web form
2. App.js processes form data
3. Health-AI.js analyzes symptoms and assesses risk
4. Results displayed in UI
5. Data saved to local database

## Security & Privacy
- Zero data transmission
- All processing local
- No external dependencies
- Patient data never leaves device
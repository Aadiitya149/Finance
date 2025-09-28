# Financify - AI-Powered Financial Advisory Platform

A comprehensive financial advisory platform that combines traditional financial planning with cutting-edge AI technology to help users make informed investment decisions.

## Features

- **AI-Powered Insights**: Get personalized financial advice using Google's Gemini AI
- **Market Analysis**: Real-time market summaries and economic analysis
- **Retirement Planning**: AI-assisted retirement planning with projections
- **Goal-Based Planning**: Personalized savings plans for specific financial goals
- **Portfolio Management**: Diversification advice and portfolio optimization
- **Tax Planning**: Comprehensive tax planning strategies for Indian taxpayers
- **Behavioral Finance Coaching**: Overcome psychological biases in investing

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6 modules), Tailwind CSS
- **Backend**: Node.js, Express.js
- **AI Integration**: Google Gemini API
- **Styling**: Tailwind CSS with custom components

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

1. Copy the environment template:
   ```bash
   cp env.example .env
   ```

2. Get your Gemini API key:
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Add it to your `.env` file:
     ```
     GEMINI_API_KEY=your_actual_api_key_here
     ```

### 3. Start the Application

```bash
npm start
```

The application will be available at `http://localhost:3000`

## Project Structure

```
financify/
├── index.html              # Homepage
├── services.html           # Services page
├── aiinsights.html         # AI Insights page
├── login.html             # Login/Signup page
├── server.js              # Express server
├── api.js                 # API integration
├── script.js              # Main application logic
├── input.css              # Tailwind CSS
├── js/
│   └── features/          # Feature modules
│       ├── marketSummary.js
│       ├── retirementAdvisor.js
│       ├── goalPlanner.js
│       ├── portfolioAdvisor.js
│       ├── economicAnalysis.js
│       ├── expenseAnalyzer.js
│       ├── behavioralCoach.js
│       └── taxPlanner.js
├── package.json
└── env.example
```

## Usage

1. **Homepage**: Overview of services and company information
2. **Services**: Detailed view of all financial services offered
3. **AI Insights**: Interactive AI tools for financial planning
4. **Login**: User authentication (UI only - backend integration pending)

## AI Features

### Market Summary
- Get daily financial news summaries
- AI-powered market analysis

### Retirement Planning
- Calculate retirement corpus projections
- Get personalized retirement advice
- Visual charts for retirement planning

### Goal-Based Planning
- Set financial goals with specific amounts and timeframes
- Get AI-generated savings plans
- Asset allocation recommendations

### Economic Analysis
- Current economic environment analysis
- Impact on personal savings and investments
- Inflation and interest rate insights

## Development

### Adding New Features

1. Create a new module in `js/features/`
2. Import and initialize in `script.js`
3. Add corresponding HTML elements
4. Update navigation if needed

### API Integration

The application uses a centralized API approach:
- All AI calls go through `/api/gemini` endpoint
- API key is stored securely in environment variables
- Error handling is built into the API layer

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

ISC License - see package.json for details

## Support

For support or questions, contact:
- Email: contact@financify.com
- Phone: (+91) 9950334859

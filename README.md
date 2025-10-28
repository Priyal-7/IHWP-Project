# WellnessFlow - Ayurveda Wellness Platform

A modern, moderate-sized React-based web application for Ayurvedic wellness assessment and personalized health recommendations with beautiful UI/UX design.

## Description

WellnessFlow is designed to help users discover their unique Ayurvedic constitution through a streamlined 8-question questionnaire and receive personalized recommendations for nutrition. The application features a modern, glass morphism design with gradient backgrounds, smooth animations, and an intuitive user interface.

## Features

- 🔐 **User Management**: User registration, login, and profile management
- 📋 **Constitution Assessment**: 8-question questionnaire to determine your Ayurvedic constitution
- 🍎 **Personalized Nutrition Guide**: Comprehensive dietary recommendations based on your constitution
- 👥 **Admin Dashboard**: Complete user management interface with analytics and search
- 📱 **Modern Responsive Design**: Glass morphism UI with gradient backgrounds and animations
- 💾 **Local Data Persistence**: Secure local storage for user data
- 🔒 **Admin Security**: Password-protected admin panel (admin123)
- 🎯 **Personal Goals**: Follow-up management system for wellness tracking

## Technology Stack

- **Frontend**: React 19.2.0
- **Styling**: Tailwind CSS 3.4.18 with custom animations
- **Icons**: Lucide React
- **Build Tool**: Create React App
- **Testing**: React Testing Library

## Design Features

- **Modern UI**: Glass morphism effects and gradient backgrounds
- **Smooth Animations**: Floating elements, hover effects, and transitions
- **Color Scheme**: Purple, pink, and orange gradients
- **Typography**: Gradient text effects and modern fonts
- **Responsive**: Mobile-first design with adaptive layouts

## Core Components

- `WelcomeScreen`: Modern welcome page with user registration and admin access
- `UserDashboard`: Comprehensive dashboard with progress tracking and personal goals
- `ConstitutionAssessment`: 8-question constitution discovery with modern UI
- `NutritionGuide`: Detailed nutrition recommendations with constitution-specific themes
- `AdminDashboard`: Full-featured admin panel with user management and analytics

## Installation Steps

### Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm start
   ```

3. **Open your browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)
   - The application will automatically reload when you make changes

## Project Structure

```
src/
├── components/
│   ├── WelcomeScreen.jsx        # Modern welcome with admin security
│   ├── UserDashboard.jsx        # Comprehensive dashboard with goals
│   ├── ConstitutionAssessment.jsx # 8-question assessment with animations
│   ├── NutritionGuide.jsx       # Detailed nutrition recommendations
│   └── AdminDashboard.jsx       # Full admin panel with analytics
├── App.js                       # Main application with modern navigation
├── App.css                      # Custom animations and glass effects
├── index.js                     # Application entry point
└── index.css                    # Base styles
```

## Usage

### For New Users
1. **Create Profile**: Register with your name and basic information
2. **Constitution Discovery**: Complete the 8-question assessment
3. **Nutrition Guide**: Access personalized dietary recommendations
4. **Personal Goals**: Add and track wellness goals

### For Returning Users
1. **Login**: Select your existing profile from the welcome screen
2. **Dashboard**: View your progress and access all features
3. **Update Information**: Modify your assessments and goals

### For Administrators
1. **Admin Access**: Click "Admin Panel" and enter password "admin123"
2. **User Management**: View, search, and manage all users
3. **Analytics**: Monitor user engagement and completion rates
4. **User Actions**: Login as users or delete user accounts

## Assessment Details

- **Questions**: 8 essential questions (reduced from 12 for better user experience)
- **Time**: Approximately 5-10 minutes to complete
- **Coverage**: Body build, skin, hair, digestion, sleep, climate preference, stress handling, energy patterns
- **Results**: Detailed constitution analysis with characteristics and recommendations

## Constitution Types

The application supports all major Ayurvedic constitutions:

- **Vata** 🌪️: Air and Space elements - Creative, energetic, adaptable
- **Pitta** 🔥: Fire and Water elements - Intelligent, focused, determined  
- **Kapha** 🌱: Earth and Water elements - Calm, patient, loving
- **Balanced** ⚖️: Harmonious combination of all elements
- **Dual Constitutions**: Combinations like Vata-Pitta, Vata-Kapha, Pitta-Kapha

## UI/UX Features

- **Glass Morphism**: Modern glass effects throughout the interface
- **Gradient Backgrounds**: Beautiful purple, pink, and orange gradients
- **Floating Animations**: Smooth floating effects on logos and elements
- **Hover Effects**: Interactive buttons with scale and shadow effects
- **Progress Visualization**: Modern progress bars and completion indicators
- **Color-Coded Results**: Constitution-specific color themes for results

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Browser Support

This application supports all modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


## Future Enhancements

- [ ] Backend integration for data persistence
- [ ] User authentication with secure login
- [ ] Advanced analytics and reporting
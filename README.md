# Food Ordering Admin Dashboard Template

A modern, responsive admin dashboard template for food ordering systems built with React, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Modern UI/UX** - Clean, minimalist design with smooth animations
- 🌙 **Dark/Light Mode** - Toggle between dark and light themes
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 🔧 **TypeScript** - Full type safety and better development experience
- 🎯 **Modular Components** - Reusable components for easy customization
- 📊 **Interactive Charts** - Beautiful charts using Recharts
- 🎨 **Tailwind CSS** - Utility-first CSS framework for rapid styling
- 📋 **Sample Data** - Comprehensive dummy data for all sections

## Pages & Features

### Dashboard
- Overview statistics cards
- Revenue and customer growth charts
- Recent orders table
- Real-time metrics

### Orders Management
- Complete orders listing
- Search and filter functionality
- Order status tracking
- Detailed order information

### Customer Management
- Customer database
- Customer statistics
- Search and filtering
- Customer insights

### Menu Management
- Menu items grid view
- Category filtering
- Add/Edit/Delete placeholders
- Availability status

### Settings
- Profile settings
- Notification preferences
- Security settings
- System configuration

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type safety and better DX
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Recharts** - Beautiful charts and graphs
- **Lucide React** - Modern icon library

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd food-ordering-admin-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
# or
yarn build
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Card.tsx
│   ├── Navbar.tsx
│   ├── Sidebar.tsx
│   └── StatCard.tsx
├── context/            # React context providers
│   └── ThemeContext.tsx
├── data/              # Dummy data and mock APIs
│   └── dummyData.ts
├── pages/             # Page components
│   ├── Dashboard.tsx
│   ├── Orders.tsx
│   ├── Customers.tsx
│   ├── Menu.tsx
│   └── Settings.tsx
├── types/             # TypeScript type definitions
│   └── index.ts
├── App.tsx            # Main app component
├── index.tsx          # App entry point
└── index.css          # Global styles
```

## Customization

### Adding New Pages

1. Create a new component in `src/pages/`
2. Add the route in `src/App.tsx`
3. Add navigation item in `src/components/Sidebar.tsx`

### Styling

The project uses Tailwind CSS with custom configuration:
- Primary color scheme in `tailwind.config.js`
- Custom components in `src/index.css`
- Dark mode support built-in

### Data Management

Replace dummy data in `src/data/dummyData.ts` with your actual API calls:
- Orders data
- Customer information
- Menu items
- Dashboard statistics

## Key Components

### ThemeProvider
Manages dark/light mode state with localStorage persistence.

### Sidebar
Responsive navigation with collapsible functionality.

### Navbar
Top navigation with search, notifications, and user profile.

### StatCard
Reusable component for displaying statistics with icons.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code examples

## Roadmap

- [ ] Add more chart types
- [ ] Implement real-time notifications
- [ ] Add user authentication
- [ ] Create more page templates
- [ ] Add internationalization support
- [ ] Implement advanced filtering
- [ ] Add export functionality

---

**Note**: This is a template project with dummy data. Replace the mock data with your actual API integrations for production use.


# Employee Portal - Angular Application

A modern, responsive Employee Portal built with Angular that provides comprehensive HR management functionality with an Office 365-like design.

## Features

### 🏠 Dashboard
- **Overview Dashboard**: Real-time employee statistics and quick access to key features
- **Employee Profile Summary**: Quick view of employee information
- **Leave Balance Display**: Current leave balances for different types
- **Performance Metrics**: Visual performance indicators and ratings
- **Payslip Summary**: Current month salary information with download option

### 👤 Employee Profile
- **Comprehensive Profile View**: Complete employee information display
- **Personal Information**: Basic details, contact information, and demographics
- **Employment Details**: Job information, department, manager, and experience
- **Salary Information**: Current salary structure and compensation details
- **Skills & Certifications**: Technical skills and professional certifications
- **Performance History**: Historical performance ratings and trends

### 📅 Leave Management
- **Leave Balance Overview**: Visual display of available leave types
- **Leave Request Form**: Comprehensive form for submitting leave requests
- **Leave History**: Complete history with filtering and sorting options
- **Status Tracking**: Real-time status updates for leave requests
- **Report Generation**: Sortable and filterable leave reports

### 💰 Payslip Management
- **Payslip Viewing**: Current and historical payslip access
- **Download Functionality**: Printable payslip generation
- **Salary Breakdown**: Detailed salary components and deductions

## Technology Stack

- **Frontend Framework**: Angular 15+
- **Styling**: CSS3 with modern design patterns
- **Icons**: Font Awesome 6.4.0
- **Responsive Design**: Mobile-first approach
- **Form Handling**: Angular Reactive Forms
- **Routing**: Angular Router

## Design Features

### Office 365-like Design
- Clean, modern interface inspired by Microsoft Office 365
- Consistent color scheme and typography
- Responsive grid layouts
- Smooth animations and transitions
- Professional card-based design

### Responsive Layout
- Mobile-first responsive design
- Adaptive navigation for different screen sizes
- Touch-friendly interface elements
- Optimized for tablets and desktops

### User Experience
- Intuitive navigation with breadcrumbs
- Clear visual hierarchy
- Consistent interaction patterns
- Loading states and feedback
- Error handling and validation

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- Angular CLI

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd EmployeePortal/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   ng serve
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200`

### Build for Production

```bash
ng build --prod
```

## Project Structure

```
src/
├── app/
│   ├── dashboard/          # Dashboard component
│   ├── login/             # Login component
│   ├── profile/           # Employee profile component
│   ├── leave-report/      # Leave management component
│   ├── app.component.*    # Main app component
│   ├── app.module.ts      # Main app module
│   └── app-routing.module.ts # Routing configuration
├── assets/                # Static assets
├── styles.css             # Global styles
└── index.html             # Main HTML file
```

## Key Components

### Dashboard Component
- Main landing page after login
- Overview of employee information
- Quick access to all features
- Real-time statistics display

### Login Component
- Secure authentication interface
- Form validation and error handling
- Remember me functionality
- Responsive design for all devices

### Profile Component
- Comprehensive employee information display
- Editable profile sections
- Performance history visualization
- Skills and certifications management

### Leave Management Component
- Leave request form with validation
- Leave balance tracking
- History with filtering and sorting
- Status management and notifications

## Styling Guidelines

### Color Palette
- **Primary Blue**: #0078d4 (Microsoft Blue)
- **Secondary Blue**: #106ebe
- **Success Green**: #107c10
- **Warning Yellow**: #ffb900
- **Error Red**: #d13438
- **Neutral Grays**: #323130, #605e5c, #e1dfdd, #f3f2f1

### Typography
- **Font Family**: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
- **Font Weights**: 400 (normal), 500 (medium), 600 (semibold)
- **Line Height**: 1.6 for body text, 1.2 for headings

### Spacing
- Consistent 8px grid system
- Responsive padding and margins
- Card spacing: 20px-30px
- Component spacing: 15px-25px

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Internet Explorer 11+

## Performance Features

- Lazy loading for components
- Optimized bundle size
- Efficient change detection
- Minimal DOM manipulation
- Responsive image handling

## Security Considerations

- Form validation on both client and server
- XSS protection through Angular's built-in sanitization
- CSRF protection for form submissions
- Secure routing with guards
- Input sanitization and validation

## Future Enhancements

- **Real-time Notifications**: WebSocket integration for live updates
- **Advanced Analytics**: Performance analytics and reporting
- **Mobile App**: Native mobile application
- **Offline Support**: Service worker for offline functionality
- **Multi-language Support**: Internationalization (i18n)
- **Dark Mode**: Theme switching capability
- **Advanced Search**: Global search functionality
- **Document Management**: File upload and management
- **Calendar Integration**: External calendar sync
- **API Integration**: Backend service integration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository.

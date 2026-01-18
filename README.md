# Core Clinic Management System

نظام إدارة العيادات الأساسي - System for clinic and practice management

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Built with](https://img.shields.io/badge/built%20with-HTML5%20|%20CSS3%20|%20JavaScript-orange.svg)

## 🎯 Overview

A comprehensive, production-ready clinic and practice management system built with pure HTML5, CSS3, and JavaScript (no external dependencies). The system is designed to be scalable, multi-user, multi-language, and responsive across all devices.

## ✨ Key Features

### Core Functionality
- ✅ **Patient Management** - Full CRUD operations, medical history, QR code generation
- ✅ **Appointment Scheduling** - Calendar view, doctor assignment, status tracking
- ✅ **Medical Records** - Patient health history, test results, examination records
- ✅ **Finance Module** - Invoice management, payment tracking, financial reports
- ✅ **Analytics & Reports** - Charts, statistics, CSV/PDF export
- ✅ **Admin Panel** - User management, audit logs, system settings, backups

### Technical Features
- ✅ **Single Page Application (SPA)** - No page reloads, smooth navigation using History API
- ✅ **Role-Based Access Control (RBAC)** - Admin, Doctor, Receptionist, Accountant roles
- ✅ **Multi-Language Support** - Arabic (RTL) and English (LTR)
- ✅ **Dark/Light Theme** - CSS variables for complete theme customization
- ✅ **Responsive Design** - Mobile-first approach, works on all screen sizes
- ✅ **Security** - XSS prevention, input sanitization, token-based auth
- ✅ **Audit Logging** - Complete activity tracking and compliance logging
- ✅ **Local Storage** - Client-side data persistence with encryption support
- ✅ **Offline Ready** - PWA-compatible for offline functionality

## 📁 Project Structure

```
core-system/
├── index.html              # Main entry point
├── login.html              # Authentication page
├── dashboard.html          # Main dashboard
├── config.js              # Application configuration
│
├── assets/
│   ├── css/
│   │   ├── theme.css      # CSS variables, light/dark themes
│   │   ├── main.css       # Main styles, layout, components
│   │   └── responsive.css # Mobile-first responsive design
│   ├── js/
│   │   ├── app.js         # Application initialization
│   │   ├── router.js      # SPA routing system
│   │   ├── auth.js        # Authentication & session management
│   │   ├── api.js         # API client & data management
│   │   ├── storage.js     # Local storage abstraction
│   │   ├── permissions.js # RBAC system
│   │   ├── utils.js       # Helper functions
│   │   ├── i18n.js        # Internationalization
│   │   └── audit.js       # Audit logging
│   └── images/            # Application images
│
└── modules/
    ├── patients/          # Patient management module
    ├── appointments/      # Appointment scheduling module
    ├── medical-records/   # Medical records module
    ├── finance/          # Finance & billing module
    ├── reports/          # Analytics & reports module
    └── admin/            # Administration panel
```

## 🚀 Quick Start

### Installation
1. Clone or download the project
2. Open `index.html` in a modern web browser
3. The application will automatically redirect to login page if not authenticated

### Demo Accounts

```
Admin Account:
Email: admin@clinic.com
Password: Admin@123

Doctor Account:
Email: doctor@clinic.com
Password: Doctor@123

Receptionist Account:
Email: receptionist@clinic.com
Password: Receptionist@123

Accountant Account:
Email: accountant@clinic.com
Password: Accountant@123
```

## 🔧 Architecture

### Core Systems

#### 1. Router System (SPA)
```javascript
Router.navigate('/dashboard');  // Navigate to route
Router.goBack();                // Go back to previous page
```

#### 2. Authentication & Sessions
```javascript
Auth.login(email, password);    // User login
Auth.logout();                  // User logout
Auth.isAuthenticated();         // Check auth status
Auth.getUser();                 // Get current user
Auth.hasPermission(permission); // Check permission
```

#### 3. Data Management
```javascript
API.getPatients();              // Fetch patients
API.createPatient(data);        // Create patient
API.updatePatient(id, data);    // Update patient
API.deletePatient(id);          // Delete patient
```

#### 4. Storage System
```javascript
Storage.setItem(key, value);    // Save data
Storage.getItem(key);           // Load data
Storage.removeItem(key);        // Delete data
Storage.clear();                // Clear all data
```

#### 5. Permissions (RBAC)
```javascript
Permissions.setRole('admin');   // Set user role
Permissions.hasPermission(perm);// Check permission
Permissions.can('view', 'patients'); // Check action
```

#### 6. Internationalization
```javascript
i18n.setLanguage('ar');         // Set language
i18n.t('key');                  // Translate key
i18n.getCurrentLanguage();      // Get current language
```

#### 7. Audit Logging
```javascript
AuditLog.log('action', 'description', metadata);
AuditLog.getLogs(filters);      // Get logs
AuditLog.exportLogs();          // Export logs to CSV
```

## 📊 Database Schema (Local Storage)

### Patients
```json
{
  "id": "unique_id",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "dateOfBirth": "1990-01-01",
  "gender": "male",
  "address": "123 Main St",
  "medicalHistory": "...",
  "createdAt": "2026-01-19",
  "updatedAt": "2026-01-19"
}
```

### Appointments
```json
{
  "id": "unique_id",
  "patientId": "patient_id",
  "date": "2026-02-01",
  "time": "14:00",
  "doctor": "Dr. Ahmed",
  "status": "pending|completed|cancelled",
  "notes": "...",
  "createdAt": "2026-01-19"
}
```

### Invoices
```json
{
  "id": "unique_id",
  "patientId": "patient_id",
  "date": "2026-01-19",
  "amount": 100.00,
  "description": "...",
  "status": "pending|paid",
  "createdAt": "2026-01-19"
}
```

## 🛡️ Security Features

- **Input Sanitization**: All user inputs are sanitized to prevent XSS attacks
- **Token-Based Authentication**: Secure token generation and validation
- **Session Management**: Automatic session timeout after inactivity
- **Role-Based Access Control**: Fine-grained permission system
- **Data Validation**: Client-side validation before submission
- **Audit Logging**: Complete tracking of all user actions
- **Secure Storage**: Data stored in browser's localStorage with optional encryption

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: 1025px - 1440px
- Large Desktop: 1440px - 1920px
- Ultra HD: > 1920px

## 🎨 Theme System

### Light Theme (Default)
- Primary Color: #2a7fff
- Secondary Color: #06a77d
- Danger Color: #ff4757
- Background: #f5f7fa

### Dark Theme
- Primary Color: #3a8fff
- Secondary Color: #06c990
- Danger Color: #ff5a6e
- Background: #121212

### Language Modes
- Arabic (RTL): `<html lang="ar" dir="rtl">`
- English (LTR): `<html lang="en" dir="ltr">`

## 🔄 API Integration

The system is fully prepared for backend integration. Modify the `API.mockData` flag in `api.js`:

```javascript
const API = new ApiClient();
API.mockData = false; // Switch to real API calls
```

Then configure the base URL:

```javascript
// In config.js
api: {
  baseUrl: "http://your-api.com/api",
  endpoints: { ... }
}
```

## 📈 Deployment

### Static Hosting (Vercel, Netlify, GitHub Pages)
1. Upload all files to your static hosting service
2. Set `index.html` as the default file
3. Configure routing to serve `index.html` for all routes

### Docker
```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Apache/Nginx
Configure URL rewriting to serve `index.html` for all routes:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] Login with different user roles
- [ ] Test CRUD operations for each module
- [ ] Verify permission restrictions
- [ ] Test responsive design on mobile devices
- [ ] Test language switching (Arabic/English)
- [ ] Test theme switching (Light/Dark)
- [ ] Check audit logs
- [ ] Export functionality (CSV)
- [ ] QR code generation
- [ ] Print functionality

## 📝 Configuration

Edit `config.js` to customize:
- Application name and version
- API endpoints
- Roles and permissions
- Password validation rules
- Pagination settings
- Feature flags
- Theme colors
- Languages

## 🔐 Security Recommendations

1. **For Production Use:**
   - Use HTTPS only
   - Implement backend authentication
   - Use JWT tokens with expiration
   - Add CSRF protection
   - Implement rate limiting
   - Add input validation on backend
   - Use secure password hashing (bcrypt)
   - Enable CORS properly

2. **User Passwords:**
   - Minimum 8 characters
   - Require uppercase letters
   - Require numbers
   - Require special characters

3. **Session Management:**
   - Default timeout: 30 minutes
   - Token refresh mechanism
   - Logout on window close (optional)

## 🚀 Advanced Features

### PWA Support
The system can be converted to a Progressive Web App:
1. Add `manifest.json`
2. Register Service Worker
3. Enable offline mode
4. Add home screen icon

### Offline Mode
```javascript
// Enable offline storage
const APP_MODE = 'offline'; // or 'online'
```

### Data Export
```javascript
// Export to CSV
Utils.exportToCSV(data, 'filename.csv');

// Export to PDF
Utils.exportToPDF(title, content, 'filename.pdf');
```

### QR Code Generation
```javascript
const qrImage = Utils.generateQRCode(patientData);
```

## 📊 Analytics

Track user behavior with built-in audit logging:
```javascript
AuditLog.getLogsByAction('login');
AuditLog.getLogsByUser('user@email.com');
AuditLog.getLogsByDateRange(start, end);
AuditLog.getStatistics();
```

## 🆘 Troubleshooting

### Page Not Loading
1. Check browser console for errors
2. Ensure all JS files are loaded
3. Check network tab for failed requests

### Authentication Issues
1. Clear browser cookies and localStorage
2. Verify login credentials
3. Check browser console for errors

### Data Not Persisting
1. Check if localStorage is enabled
2. Check browser's storage limit
3. Clear cache and reload

### Style Issues
1. Clear CSS cache
2. Check if CSS files are loaded
3. Verify theme settings

## 📚 Documentation

- **User Guide**: See each module's README
- **API Reference**: See `api.js` comments
- **Configuration**: See `config.js`
- **Styling**: See `assets/css/`

## 🤝 Support

For issues and feature requests, please create an issue in the project repository.

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🎯 Future Enhancements

- [ ] Real-time notifications
- [ ] Video consultation support
- [ ] Advanced scheduling (recurring appointments)
- [ ] Multi-clinic support
- [ ] Prescription management
- [ ] Insurance integration
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Inventory management
- [ ] SMS/Email notifications
- [ ] Payment gateway integration
- [ ] Telemedicine features

## 👨‍💻 Development Team

**Full Stack Development Team:**
- System Architect
- Frontend Engineer (HTML5 / CSS3 / JS)
- UI/UX Designer
- Security Engineer
- Product Manager

## 🏆 Features Summary

| Feature | Status | Details |
|---------|--------|---------|
| Patient Management | ✅ | Full CRUD, QR codes, search |
| Appointments | ✅ | Calendar, scheduling, notifications |
| Medical Records | ✅ | Patient history, test results |
| Finance | ✅ | Invoices, payments, reports |
| Reports | ✅ | Analytics, charts, exports |
| RBAC | ✅ | 4 roles with granular permissions |
| Multi-Language | ✅ | Arabic & English with RTL/LTR |
| Dark Mode | ✅ | Complete theme system |
| Responsive | ✅ | Mobile, tablet, desktop |
| Audit Log | ✅ | Complete activity tracking |
| Authentication | ✅ | Token-based with sessions |
| API Ready | ✅ | Easy backend integration |

---

**Made with ❤️ for better healthcare management**

Version 1.0.0 | Updated January 2026

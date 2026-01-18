# ⚡ Quick Start Guide

## 🚀 Getting Started in 2 Minutes

### Step 1: Open the Application
Simply open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge).

```
File → Open → Select core-system/index.html
```

### Step 2: Login
Use one of the demo accounts:

**Option 1: Admin Access**
- Email: `admin@clinic.com`
- Password: `Admin@123`

**Option 2: Doctor Access**
- Email: `doctor@clinic.com`
- Password: `Doctor@123`

**Option 3: Receptionist Access**
- Email: `receptionist@clinic.com`
- Password: `Receptionist@123`

**Option 4: Accountant Access**
- Email: `accountant@clinic.com`
- Password: `Accountant@123`

### Step 3: Explore!
After login, you'll see the main dashboard. Click on the navigation items to explore:

---

## 📚 Module Overview

### 1. 📊 Dashboard
**What:** Overview of the entire clinic system
- View statistics (total patients, appointments, revenue)
- See recent patients
- Check pending appointments
- Access quick actions

**How to Use:**
1. Click "لوحة التحكم" (Dashboard) in menu
2. View all statistics
3. Click quick action buttons

---

### 2. 👥 Patients Module
**What:** Manage all patient information
- Add new patients
- Edit patient details
- Delete patients
- Search by name, email, or phone
- Generate QR codes
- View medical history

**How to Use:**
1. Click "المرضى" (Patients) in menu
2. Click "إضافة مريض" (Add Patient)
3. Fill in the form
4. Click "حفظ" (Save)
5. Use search box to find patients
6. Click ✏️ to edit or 🗑️ to delete

---

### 3. 📅 Appointments Module
**What:** Schedule and manage appointments
- Create new appointments
- View calendar
- Filter by date
- Assign doctors
- Track appointment status

**How to Use:**
1. Click "المواعيد" (Appointments) in menu
2. Click "حجز موعد" (Book Appointment)
3. Select patient and date/time
4. Click "حفظ" (Save)
5. Click on calendar dates to view appointments

---

### 4. 📋 Medical Records
**What:** Store patient medical history
- Add examination records
- Store lab results
- Keep medical notes
- View patient history

**How to Use:**
1. Click "السجلات الطبية" (Medical Records)
2. Select a patient from dropdown
3. Click "إضافة سجل" (Add Record)
4. Enter examination details
5. Click "حفظ" (Save)

---

### 5. 💰 Finance Module
**What:** Manage invoices and payments
- Create invoices
- Track payments
- View financial summary
- Print invoices
- Export financial data

**How to Use:**
1. Click "النظام المالي" (Finance)
2. Click "إنشاء فاتورة" (Create Invoice)
3. Select patient and amount
4. Choose payment status
5. Click "حفظ" (Save)
6. Use filter to view paid/pending invoices

---

### 6. 📊 Reports Module
**What:** Analytics and statistics
- Generate custom reports
- View charts and graphs
- Export to CSV
- Filter by date range
- Track trends

**How to Use:**
1. Click "التقارير" (Reports)
2. Select report type
3. Set date range
4. Click "توليد تقرير" (Generate Report)
5. Click "تصدير" (Export) to save as CSV

---

### 7. ⚙️ Admin Panel
**What:** System administration
- Manage users
- View audit logs
- System settings
- Create backups

**How to Use:**
1. Click "الإدارة" (Admin) - only visible to admins
2. Switch between tabs (Users, Logs, Settings)
3. Manage system settings
4. View activity logs
5. Create backups

---

## 🌐 Language & Theme

### Change Language
Click the **EN** button in top-right corner:
- English (LTR) ↔️ عربي (RTL)

### Change Theme
Click the **🌙** button in top-right corner:
- Light Mode ☀️
- Dark Mode 🌙

---

## 🔑 Key Features Explained

### Search Function
```
🔍 Type patient name or email to instant search
```

### Export Data
```
📥 Click "تصدير" (Export) to download CSV file
```

### QR Code
```
📱 Click QR button next to patient to generate code
```

### Print
```
🖨️ Click print button in finance to print invoice
```

### Delete
```
🗑️ Click delete button - confirm deletion
```

---

## 💡 Tips & Tricks

### Search Tips
- **Fast search**: Use Ctrl+F to search in page
- **Filter**: Use dropdown filters
- **Sort**: Click table headers to sort

### Keyboard Shortcuts
- **Tab**: Navigate between fields
- **Enter**: Submit form
- **Escape**: Close modal/dialog
- **Ctrl+P**: Print current page

### Data Management
- All data saved to browser automatically
- Clear browser cache to reset all data
- Use export to backup important data

---

## ⚠️ Important Notes

### Demo Mode
- All data stored in browser (LocalStorage)
- Data clears if browser cache is cleared
- For production: Connect to real backend

### User Roles
Each role has different permissions:

| Feature | Admin | Doctor | Reception | Accountant |
|---------|-------|--------|-----------|------------|
| Patients | ✅ | ✅ | ✅ | ✅ |
| Appointments | ✅ | ✅ | ✅ | ❌ |
| Records | ✅ | ✅ | ❌ | ❌ |
| Finance | ✅ | ❌ | ❌ | ✅ |
| Reports | ✅ | ✅ | ❌ | ✅ |
| Admin | ✅ | ❌ | ❌ | ❌ |

### Session Timeout
- Automatically logs out after 30 minutes of inactivity
- Click anywhere to refresh session

---

## 🆘 Troubleshooting

### I Can't Log In
- **Check:** Email and password are correct
- **Try:** Use one of the demo accounts listed above
- **Clear:** Browser cookies and cache

### Data is Missing
- **Check:** Did you clear browser cache?
- **Try:** Reload the page (F5)
- **Reset:** All data is in browser, not saved to server

### Page Won't Load
- **Check:** Did you open `index.html`?
- **Try:** Use Chrome or Firefox (latest version)
- **Update:** JavaScript may be disabled

### Export Not Working
- **Check:** Is browser blocking downloads?
- **Try:** Allow downloads for this site
- **Note:** Works in desktop browsers, limited on mobile

---

## 📞 Contact & Support

### For Issues:
1. Check browser console (F12)
2. Look for red error messages
3. Try refreshing the page
4. Clear browser cache

### For Customization:
- Edit `config.js` for settings
- Edit CSS files for styling
- Edit `modules/` for features

---

## 🎯 What's Next?

### Explore More:
1. ✅ Create a test patient
2. ✅ Schedule an appointment
3. ✅ Add a medical record
4. ✅ Create an invoice
5. ✅ Generate a report
6. ✅ Switch language to Arabic
7. ✅ Try dark theme
8. ✅ View admin panel

### For Production:
1. Replace mock API with real backend
2. Add real user authentication
3. Set up database
4. Configure HTTPS
5. Add email notifications
6. Deploy to hosting

---

## 📖 Full Documentation

For complete documentation, see:
- `README.md` - Full feature list
- `PROJECT_SUMMARY.md` - Project overview
- Code comments in each file

---

**Happy exploring! 🎉**

The system is fully functional and ready to use. Start by creating some test patients and appointments!

Last Updated: January 19, 2026

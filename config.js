/**
 * Core System Configuration
 * Central configuration for the entire application
 */

const CONFIG = {
  // Application Information
  app: {
    name: "Core Clinic Management System",
    version: "1.0.0",
    environment: "development"
  },

  // API Configuration (Ready for Backend Integration)
  api: {
    baseUrl: "http://localhost:3000/api",
    timeout: 30000,
    endpoints: {
      auth: "/auth",
      patients: "/patients",
      appointments: "/appointments",
      medicalRecords: "/medical-records",
      finance: "/finance",
      reports: "/reports",
      users: "/users",
      admin: "/admin"
    }
  },

  // Authentication Settings
  auth: {
    tokenKey: "core_token",
    userKey: "core_user",
    sessionTimeout: 30 * 60 * 1000, // 30 minutes
    refreshTokenKey: "core_refresh_token"
  },

  // Supported Languages
  languages: {
    ar: { name: "العربية", dir: "rtl" },
    en: { name: "English", dir: "ltr" }
  },

  // Theme Configuration
  themes: {
    light: {
      primary: "#2a7fff",
      secondary: "#06a77d",
      danger: "#ff4757",
      warning: "#ffa502",
      success: "#2ed573",
      bg: "#f5f7fa",
      bgAlt: "#ffffff",
      text: "#2c3e50",
      textMuted: "#7f8c8d",
      border: "#e0e0e0"
    },
    dark: {
      primary: "#3a8fff",
      secondary: "#06c990",
      danger: "#ff5a6e",
      warning: "#ffb821",
      success: "#3fe584",
      bg: "#121212",
      bgAlt: "#1e1e1e",
      text: "#e0e0e0",
      textMuted: "#b0b0b0",
      border: "#333333"
    }
  },

  // User Roles and Permissions
  roles: {
    admin: {
      name: "Administrator",
      permissions: ["all"]
    },
    doctor: {
      name: "Doctor",
      permissions: ["patients.view", "patients.edit", "medical-records.view", "medical-records.edit", "appointments.view", "reports.view"]
    },
    receptionist: {
      name: "Receptionist",
      permissions: ["patients.view", "patients.create", "appointments.view", "appointments.create", "appointments.edit"]
    },
    accountant: {
      name: "Accountant",
      permissions: ["finance.view", "finance.create", "finance.edit", "reports.view", "patients.view"]
    }
  },

  // Validation Rules
  validation: {
    password: {
      minLength: 8,
      requireUppercase: true,
      requireNumbers: true,
      requireSpecialChars: true
    },
    phone: {
      pattern: /^[0-9\-\+\(\)\s]{10,}$/
    },
    email: {
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    }
  },

  // Pagination
  pagination: {
    itemsPerPage: 10,
    maxPages: 5
  },

  // Data Storage
  storage: {
    type: "localStorage", // localStorage or sessionStorage
    version: "1.0.0"
  },

  // Feature Flags
  features: {
    qrCodeGeneration: true,
    pdfExport: true,
    csvExport: true,
    offlineMode: true,
    notifications: true,
    auditLog: true
  }
};

// Freeze config to prevent modification
Object.freeze(CONFIG);

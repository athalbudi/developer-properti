# PROJECT INFO

## 1. Struktur Proyek

```
mobile/
├── App.tsx                          # Entry point
├── app.json                         # Expo configuration
├── babel.config.js                  # Babel configuration
├── package.json                     # Dependencies & scripts
├── tsconfig.json                    # TypeScript configuration
├── .env.example                     # Environment variables example
├── .gitignore
├── .eslintrc.js                     # ESLint configuration
├── assets/
│   ├── splash.png                   # Splash screen image
│   └── icon.png                     # App icon
├── src/
│   ├── AppRoot.tsx                  # Root component with providers
│   ├── hooks/
│   │   ├── useAuth.tsx              # Authentication context & hook
│   │   ├── useLoadingState.ts       # Loading state hook
│   │   ├── useNetwork.ts            # Network connection detection
│   │   └── useOfflineQueue.ts      # Offline queue management hook
│   ├── components/
│   │   ├── ui.tsx                   # Reusable UI components
│   │   ├── MetricCard.tsx           # Metric display card
│   │   ├── PillSelector.tsx         # Pill selection component
│   │   ├── UrgencyBadge.tsx         # Urgency indicator badge
│   │   ├── ImagePreview.tsx         # Image preview grid
│   │   └── ErrorBoundary.tsx        # Error boundary wrapper
│   ├── navigation/
│   │   ├── AppNavigator.tsx         # Main navigation setup
│   │   └── types.ts                 # Navigation type definitions
│   ├── screens/
│   │   ├── shared/
│   │   │   └── LoginScreen.tsx      # Login screen
│   │   ├── customer/
│   │   │   ├── CustomerHomeScreen.tsx
│   │   │   ├── CustomerProgressScreen.tsx
│   │   │   ├── CustomerBillingScreen.tsx
│   │   │   ├── CustomerDocumentsScreen.tsx
│   │   │   ├── CustomerSupportScreen.tsx
│   │   │   ├── PhotoGalleryScreen.tsx
│   │   │   ├── TicketDetailScreen.tsx
│   │   │   └── FaqContactScreen.tsx
│   │   ├── pengawas/
│   │   │   ├── FieldHomeScreen.tsx
│   │   │   ├── FieldAttendanceScreen.tsx
│   │   │   ├── AttendanceHistoryScreen.tsx
│   │   │   ├── FieldUnitsScreen.tsx
│   │   │   ├── FieldUnitDetailScreen.tsx
│   │   │   ├── FieldMilestonesScreen.tsx
│   │   │   ├── MilestoneListScreen.tsx
│   │   │   ├── FieldUpdateHistoryScreen.tsx
│   │   │   ├── FieldIssuesScreen.tsx
│   │   │   ├── IssueHistoryScreen.tsx
│   │   │   ├── FieldNotificationsScreen.tsx
│   │   │   ├── FieldDailyReportScreen.tsx
│   │   │   ├── ProjectDashboardScreen.tsx
│   │   │   ├── ProjectReportsScreen.tsx
│   │   │   ├── TeamManagementScreen.tsx
│   │   │   ├── TeamAttendanceScreen.tsx
│   │   │   └── ApprovalScreen.tsx
│   │   └── field-app/
│   │       ├── MilestoneListScreen.tsx
│   │       ├── MilestoneUpdateScreen.tsx
│   │       ├── UnitSelectScreen.tsx
│   │       ├── UnitDetailScreen.tsx
│   │       ├── ProjectSelectScreen.tsx
│   │       ├── PhotoCaptureScreen.tsx
│   │       ├── IssueFormScreen.tsx
│   │       └── UpdateHistoryScreen.tsx
│   ├── services/
│   │   ├── api.ts                    # API client with mock fallback
│   │   ├── mock-data.ts              # Mock data for development
│   │   ├── storage.ts                # AsyncStorage & SecureStore utilities
│   │   ├── notifications.ts          # Push notifications service
│   │   ├── media.ts                  # Photo capture & upload utilities
│   │   ├── location.ts               # Location services
│   │   └── crypto.ts                 # Crypto utilities
│   ├── theme/
│   │   ├── colors.ts                 # Color design tokens
│   │   ├── spacing.ts                # Spacing design tokens
│   │   ├── typography.ts             # Typography design tokens
│   │   └── index.ts                  # Theme exports
│   ├── types/
│   │   └── index.ts                  # TypeScript type definitions
│   └── utils/
│       ├── format.ts                 # Formatting utilities
│       ├── dateUtils.ts              # Date formatting utilities
│       ├── roleAccess.ts             # Role-based access control
│       └── captureCallback.ts        # Photo capture callback handler
tests/
└── unit/
    ├── useNetwork.test.ts
    ├── photo-gallery.test.tsx
    ├── offline-queue.test.ts
    ├── format.test.ts
    ├── format-extended.test.ts
    └── attendance-format.test.ts
```

### Framework/Library Utama
- **React Native** v0.81.5
- **Expo** ~54.0.34

### Versi Dependencies Utama (package.json)

**Dependencies:**
| Package | Versi |
|---------|-------|
| expo | ~54.0.34 |
| react | 19.1.0 |
| react-native | 0.81.5 |
| @react-navigation/native | ^7.2.2 |
| @react-navigation/native-stack | ^7.14.10 |
| @react-navigation/bottom-tabs | ^7.15.9 |
| @react-native-async-storage/async-storage | 2.2.0 |
| @react-native-community/netinfo | 11.4.1 |
| expo-font | ~14.0.11 |
| expo-image-picker | ~17.0.11 |
| expo-location | ^55.1.10 |
| expo-notifications | ~0.32.17 |
| expo-secure-store | ^55.0.14 |
| expo-local-authentication | ~17.0.8 |

**DevDependencies:**
| Package | Versi |
|---------|-------|
| typescript | ~5.9.2 |
| jest | ^29.7.0 |
| @testing-library/react-native | ^13.0.0 |

---

## 2. Teknologi & Stack

- **Bahasa Pemrograman:** TypeScript
- **Framework Mobile:** React Native dengan Expo
- **State Management:** React Context (custom AuthContext di `useAuth.tsx`)
- **Library Navigasi:** React Navigation (Native Stack + Bottom Tabs)
- **HTTP Client:** Fetch API native dengan wrapper custom di `services/api.ts`
- **Library UI Component:** Komponen custom di `components/ui.tsx`
- **Storage:** AsyncStorage + Expo SecureStore
- **Notifikasi:** Expo Notifications
- **Kamera/Gambar:** Expo Image Picker
- **Lokasi:** Expo Location
- **Biometrik:** Expo Local Authentication
- **Animasi:** React Native Animated API

---

## 3. Halaman / Screen yang Sudah Ada

### Customer Role

| File | Screen | Komponen UI | Navigasi | API/Mock |
|------|--------|-------------|----------|----------|
| `src/screens/customer/CustomerHomeScreen.tsx` | Portal Customer | Card, SectionTitle, FadeInView, Badge, Progress bar, QuickAction grid | Tab navigation ke Progres, Tagihan, Dokumen, Bantuan | `getCustomerOverviewData` (API/mock) |
| `src/screens/customer/CustomerProgressScreen.tsx` | Progres Unit | Card, SectionTitle, SlideInView, Badge, Pressable photo links | ke PhotoGallery via navigation | `getCustomerProgressData` (API/mock) |
| `src/screens/customer/CustomerBillingScreen.tsx` | Tagihan & Pembayaran | Card, Badge, LabeledInput, PrimaryButton, SecondaryButton, Image preview | Tidak ada | `getCustomerBillingData`, `submitPaymentProof` (API/mock) |
| `src/screens/customer/CustomerDocumentsScreen.tsx` | Dokumen Digital | Card, Badge, SectionTitle, Skeleton, Download button, Handover checklist | Tidak ada | `getCustomerDocuments`, `getHandoverInfo` (API/mock) |
| `src/screens/customer/CustomerSupportScreen.tsx` | Bantuan | Card, Badge, LabeledInput, Pressable ticket items, FAQ list | ke TicketDetail, FaqContact | `getCustomerSupportData`, `createCustomerTicket` (API/mock) |
| `src/screens/customer/PhotoGalleryScreen.tsx` | Galeri Foto | FlatList horizontal, Image viewer, Overlay text | Tidak ada (diterima via params) | `getCustomerProgressData` (API/mock) |
| `src/screens/customer/TicketDetailScreen.tsx` | Detail Tiket | Card, Badge, replies list | Tidak ada | Data dari mock-data |
| `src/screens/customer/FaqContactScreen.tsx` | FAQ & Kontak | Card, FAQ list | Tidak ada | Data dari mock-data |

### Field Engineer Role (SITE_ENGINEER)

| File | Screen | Komponen UI | Navigasi | API/Mock |
|------|--------|-------------|----------|----------|
| `src/screens/pengawas/FieldHomeScreen.tsx` | Dashboard Lapangan | Card, MetricCard, Badge, QuickAction grid, Progress bar | Tab navigation | `getFieldProjects`, `getRoleNotifications` (API/mock) |
| `src/screens/pengawas/FieldAttendanceScreen.tsx` | Absensi Lapangan | Card, Badge, Animated buttons, CountUpNumber, Status check | ke AttendanceHistory | `getFieldAttendanceHistory`, `getFieldAttendanceSummary`, `submitAttendance` (API/mock) |
| `src/screens/pengawas/AttendanceHistoryScreen.tsx` | Riwayat Absensi | Card, List, Badge | Tidak ada | `getFieldAttendanceHistory` (API/mock) |
| `src/screens/pengawas/FieldUnitsScreen.tsx` | Monitoring Unit | Card, PillSelector, LabeledInput, Progress bar, Stats grid | Tidak ada | `getFieldUnits`, `getProjectOptions` (API/mock) |
| `src/screens/pengawas/FieldUnitDetailScreen.tsx` | Detail Unit | Card, Badge, Detail info | Tidak ada | `getFieldUnits` (API/mock) |
| `src/screens/pengawas/FieldMilestonesScreen.tsx` | Milestone | Card, Milestone list | ke MilestoneList | `getUnitMilestones` (API/mock) |
| `src/screens/pengawas/MilestoneListScreen.tsx` | Daftar Milestone | Card, Milestone list dengan progress | ke MilestoneUpdate | `getUnitMilestones` (API/mock) |
| `src/screens/pengawas/FieldUpdateHistoryScreen.tsx` | Riwayat Update | Card, Update history list | Tidak ada | `getFieldDailyReports` (API/mock) |
| `src/screens/pengawas/FieldIssuesScreen.tsx` | Kendala Lapangan | Card, Issue list, Badge | ke IssueHistory | `getFieldIssues` (API/mock) |
| `src/screens/pengawas/FieldNotificationsScreen.tsx` | Notifikasi | Card, Notification list | Tidak ada | `getRoleNotifications` (API/mock) |
| `src/screens/pengawas/FieldDailyReportScreen.tsx` | Laporan Harian | Card, Form inputs, Photo picker | Tidak ada | `getFieldDailyReports`, `submitDailyReport` (API/mock) |

### Shared Screens

| File | Screen | Komponen UI | Navigasi | API/Mock |
|------|--------|-------------|----------|----------|
| `src/screens/shared/LoginScreen.tsx` | Login | ScreenShell, LabeledInput, PrimaryButton, Demo credentials, Biometric login | ke role-based tabs setelah login | `login`, `registerPushToken`, `registerBiometricCredential` (API/mock) |

---

## 4. Navigasi & Alur Aplikasi

### Alur Navigasi Utama

```
LoginScreen (tanpa auth)
    ↓
Auth Check (AuthProvider)
    ↓
Role-Based Navigation
    ↓
├── CUSTOMER → CustomerTabsNavigator
│   ├── Beranda (CustomerHomeScreen)
│   │   → Tab: Progres, Tagihan, Dokumen, Bantuan
│   ├── Progres (CustomerProgressScreen)
│   │   → PhotoGallery (dengan photos params)
│   ├── Tagihan (CustomerBillingScreen)
│   │   → Tidak ada navigasi nested
│   ├── Dokumen (CustomerDocumentsScreen)
│   │   → Tidak ada navigasi nested
│   └── Bantuan (CustomerSupportScreen)
│       → TicketDetail (dengan ticketId params)
│       → FaqContact (static FAQ)
│
├── PROJECT_MANAGER → ProjectManagerTabsNavigator
│   ├── Dashboard (ProjectDashboardScreen)
│   │   → Tab: Approval, Team, Laporan, Notifikasi
│   ├── Approval (ApprovalScreen)
│   │   → Tidak ada navigasi nested
│   ├── Team (TeamManagementScreen)
│   │   → Tab: TeamAttendance, FieldUnits, FieldUnitDetail, dll
│   └── Laporan (ProjectReportsScreen)
│       → Tidak ada navigasi nested
│
└── SITE_ENGINEER → FieldTabsNavigator
    ├── Beranda (FieldHomeScreen)
    │   → Tab: Milestone, Unit, Kendala, Notifikasi
    ├── Milestone (MilestoneListScreen)
    │   → MilestoneUpdate (dengan milestoneId params)
    ├── Unit (UnitSelectScreen)
    │   → UnitDetail (dengan unitId params)
    ├── Kendala (IssueFormScreen)
    │   → IssueForm, IssueHistory
    └── Notifikasi (FieldNotificationsScreen)
        → Tidak ada navigasi nested
```

### Sistem Autentikasi / Routing Guard

- **AuthProvider** (`useAuth.tsx`) mengelola state autentikasi global
- Auto-lock setelah 15 menit tidak aktif (AUTO_LOCK_TIMEOUT_MS)
- Jika tidak ada auth, user diarahkan ke LoginScreen
- Role-based navigation: aplikasi memilih navigator berdasarkan `auth.user.role`
- Roles yang didukung: `CUSTOMER`, `SITE_ENGINEER`, `PROJECT_MANAGER`

---

## 5. State Management & Data

### Pengelolaan Data

- **Global State:** AuthContext di `useAuth.tsx` mengelola:
  - `auth` object (token, user info)
  - `isBootstrapping` state
  - `signIn`, `signOut`, `setSession` functions

- **Local State per Komponen:** Setiap screen menggunakan `useState` untuk:
  - Data yang ditampilkan (projects, units, milestones, dll)
  - Loading states
  - Error message
  - Form inputs

### Offline Queue

- `useOfflineQueue.ts` mengelola queue data offline di AsyncStorage
- Tipe queue: `MILESTONE_UPDATE`
- Queue otomatis disinkronkan saat koneksi kembali

### Mock Data

**File:** `src/services/mock-data.ts`

**Entitas Mock:**
- `mockUsers` - 3 user dengan roles: SITE_ENGINEER, PROJECT_MANAGER, CUSTOMER
- `projects` - 2 proyek: Cluster Magnolia, Cluster Azalea
- `units` - 4 unit bangunan dengan status progress
- `milestones` - 8 milestone pekerjaan dengan checklist
- `issues` - 3 kendala lapangan
- `notifications` - 4 notifikasi berdasarkan role
- `billingSummary`, `invoices`, `payments` - Data faktur
- `documents` - 4 dokumen legal
- `tickets` - 2 tiket bantuan
- `faq` - 3 FAQ items
- `attendanceRecords` - 5 record absensi
- `dailyReports` - 2 laporan harian

---

## 6. Integrasi API (Eksisting)

### Base URL
```
API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? "http://localhost:4000"
REQUEST_TIMEOUT_MS = 10000
```

### Endpoint yang Sudah Dipersiapkan

| Function | Endpoint | Method |
|----------|----------|--------|
| `login` | `/auth/login` | POST |
| `getFieldProjects` | `/mobile/field/projects` | GET |
| `getProjectOptions` | `/mobile/field/project-options` | GET |
| `getFieldUnits` | `/mobile/field/units` | GET |
| `getUnitMilestones` | `/mobile/field/units/{unitId}/milestones` | GET |
| `submitMilestoneUpdate` | `/mobile/field/milestones/{id}` | PATCH |
| `getFieldIssues` | `/mobile/field/issues` | GET |
| `createFieldIssue` | `/mobile/field/issues` | POST |
| `changeIssueStatus` | `/mobile/field/issues/{id}` | PATCH |
| `getRoleNotifications` | `/mobile/notifications` | GET |
| `markNotificationsAsRead` | `/mobile/notifications/mark-read` | POST |
| `registerPushToken` | `/mobile/notifications/push-token` | POST |
| `registerBiometricCredential` | `/mobile/auth/biometric-credential` | POST |
| `getCustomerOverviewData` | `/mobile/customer/overview` | GET |
| `getCustomerProgressData` | `/mobile/customer/progress` | GET |
| `getCustomerBillingData` | `/mobile/customer/billing` | GET |
| `submitPaymentProof` | `/mobile/customer/payments` | POST |
| `getCustomerDocuments` | `/mobile/customer/documents` | GET |
| `getCustomerSupportData` | `/mobile/customer/support` | GET |
| `createCustomerTicket` | `/mobile/customer/support/tickets` | POST |
| `replyToTicket` | `/mobile/customer/support/tickets/{id}/reply` | POST |
| `getFieldAttendanceHistory` | `/mobile/field/attendance` | GET |
| `getFieldAttendanceSummary` | `/mobile/field/attendance/summary` | GET |
| `submitAttendance` | `/mobile/field/attendance` | POST |
| `updateFieldAttendance` | `/mobile/field/attendance/{id}` | PATCH |
| `getFieldDailyReports` | `/mobile/field/reports` | GET |
| `getFieldDailyReport` | `/mobile/field/reports/{id}` | GET |
| `submitDailyReport` | `/mobile/field/reports` | POST |
| `getHandoverInfo` | `/mobile/customer/handover/{unitId}` | GET |

### Struktur Request/Response

- Semua request menggunakan header `Content-Type: application/json` dan `Authorization: Bearer {token}`
- Response bisa langsung data atau dibungkus `{ data: ... }`
- Token diperlukan untuk semua endpoint kecuali login

---

## 7. Aset & Komponen Reusable

### Komponen Reusable (`src/components/ui.tsx`)

| Komponen | Kegunaan |
|----------|----------|
| ScreenShell | Shell layar dengan header, scroll, safe area |
| Card | Container dengan shadow & border |
| FadeInView | Animasi fade in |
| SlideInView | Animasi slide dengan delay |
| SectionTitle | Judul section dengan caption |
| Badge | Label status dengan tone (neutral/success/warning/danger/info) |
| StatusBanner | Banner pesan error/success |
| PrimaryButton | Tombol utama dengan animasi |
| SecondaryButton | Tombol sekunder |
| TextButton | Text-only button |
| IconButton | Button dengan icon |
| LabeledInput | TextInput dengan label & hint |
| EmptyState | State kosong dengan optional action |
| Skeleton | Loading placeholder |
| SkeletonList | Daftar skeleton items |
| ConfirmationDialog | Dialog konfirmasi |
| AnimatedProgressBar | Progress bar dengan animasi |
| CountUpNumber | Angka yang naik dengan animasi |

### Komponen Lain

| File | Komponen |
|------|----------|
| MetricCard.tsx | Card metric dengan count-up animation |
| PillSelector.tsx | Selector berupa pill chips |
| UrgencyBadge.tsx | Badge khusus urgensi kendala |
| ImagePreview.tsx | Grid preview foto |
| ErrorBoundary.tsx | Boundary untuk catch error |

### Aset

- `assets/icon.png` - App icon
- `assets/splash.png` - Splash screen image
- `@expo-google-fonts/inter` - Font Inter
- `@expo-google-fonts/plus-jakarta-sans` - Font Plus Jakarta Sans
- `@expo/vector-icons` - Ionicons

### Design System

**File:** `src/theme/colors.ts`

- Primary: `#1a6d78`
- Neutral scale: 50-900 (grayscale)
- Semantic colors: success, warning, danger, info
- Status urgency: critical, high, medium, low

**File:** `src/theme/spacing.ts`

- Base unit: 4px
- Scale: xs(4), sm(8), md(12), lg(16), xl(20), xxl(24), xxxl(32), huge(64)

---

## 8. Hal yang Belum Diimplementasi / Terlihat Incomplete

### Screen/Fitur Incomplete

1. **TeamManagementScreen.tsx** - Menggunakan mock data inline, belum terhubung ke API
2. **TeamAttendanceScreen.tsx** - Menggunakan mock data, belum ada integrasi API
3. **ProjectReportsScreen.tsx** - Menggunakan mock data, belum terhubung ke backend
4. **FieldUnitDetailScreen.tsx** - Terhubung ke mock data, belum ke API
5. **FieldIssuesScreen.tsx** - Terhubung ke mock data, belum ke API
6. **TicketDetailScreen.tsx** - Memuat dari mock, belum ada API fetch spesifik

### Fungsi Placeholder

1. `registerPushToken` - Di-catch error, tidak ada response sukses yang ditampilkan
2. `registerBiometricCredential` - Di-catch error, tidak ada response sukses
3. `uploadPhoto` di `MilestoneUpdateScreen` - Menggunakan mock fallback
4. `downloadDocument` di `CustomerDocumentsScreen` - Menggunakan media service

### Integrasi Belum Terhubung

1. Notifikasi push tidak terhubung ke backend (hanya simulasi)
2. Upload foto belum terhubung ke storage service yang sebenarnya
3. Beberapa screen Project Manager masih menggunakan mock data inline

---

## 9. Catatan Tambahan

### Fitur Unggulan

1. **Role-Based Navigation** - Tiga peran pengguna dengan interface yang berbeda
2. **Offline Queue System** - Data otomatis disimpan saat offline dan sinkron saat online kembali
3. **Biometrik Login** - Dukungan fingerprint/Face ID dengan fallback ke password
4. **Auto Lock** - Session otomatis dikunci setelah 15 menit tidak aktif
5. **Push Notifications** - Siap untuk notifikasi real-time
6. **Location-based Attendance** - Absensi memerlukan validasi lokasi

### Potensi Masalah

1. **Duplikasi Screen:** `MilestoneListScreen` ada di folder `pengawas/` dan `field-app/` - kemungkinan redundant
2. **UnitSelectScreen** di `field-app/` tidak terhubung ke API yang jelas
3. **UpdateHistoryScreen** di `field-app/` - belum jelas sumber data
4. **Expo Go Limitation:** Push notifications di skip di Expo Go karena SDK 53+ tidak mendukri

### Environment Variables (.env.example)

- `EXPO_PUBLIC_API_BASE_URL` - Backend API URL
- `EXPO_PUBLIC_WHATSAPP_NUMBER` - Nomor WhatsApp customer service

### Scripts

- `npm run dev` - Expo start di port 8082
- `npm run android` - Build Android
- `npm run ios` - Build iOS
- `npm run web` - Expo web di port 19006
- `npm run typecheck` - TypeScript type check
- `npm run test` - Jest unit test
- `npm run lint` - ESLint
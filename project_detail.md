# PROJECT DETAIL

## 1. Klarifikasi Struktur Role & Navigasi

### 1a. Folder `field-app/` vs `pengawas/`

**File:** `src/navigation/AppNavigator.tsx`

**Pertanyaan & Jawaban:**

1. **Apakah folder `field-app/` digunakan oleh role yang sama dengan `pengawas/` (SITE_ENGINEER)?**
   
   Ya, keduanya digunakan oleh role `SITE_ENGINEER`. Di `AppNavigator.tsx` baris 396-402, terlihat bahwa ketika `auth.user.role` bukan `CUSTOMER` atau `PROJECT_MANAGER`, maka akan menggunakan `FieldTabsNavigator`.

2. **Screen mana saja dari `field-app/` yang benar-benar dipanggil di navigator?**
   
   Dari `FieldTabsNavigator` (FieldStack):
   - `UnitSelectScreen` - di-stack sebagai "UnitSelect" (baris 172)
   - `IssueFormScreen` - di-stack sebagai "IssueForm" (baris 196-199)
   
   Dari `FieldStack` langsung:
   - `MilestoneListScreen` (field-app) - di-stack sebagai "MilestoneList" (baris 176-179)
   - `MilestoneUpdateScreen` - di-stack sebagai "MilestoneUpdate" (baris 181-184)
   - `UnitDetailScreen` (field-app) - di-stack sebagai "UnitDetailField" (baris 186-189)
   - `PhotoCaptureScreen` - di-stack sebagai "PhotoCapture" (baris 191-194)
   - `UpdateHistoryScreen` (field-app) - di-stack sebagai "UpdateHistoryField" (baris 201-204)

3. **Screen mana saja dari `pengawas/` yang benar-benar dipanggil di navigator?**
   
   Dari `ProjectManagerTabsNavigator`:
   - `ProjectDashboardScreen` - di-stack sebagai "Dashboard" (baris 288)
   - `ApprovalScreen` - di-stack sebagai "Approval" (baris 291-293)
   - `TeamManagementScreen` - di-stack sebagai "Team" (baris 296-298)
   - `ProjectReportsScreen` - di-stack sebagai "Laporan" (baris 300-303)
   - `FieldNotificationsScreen` - di-stack sebagai "Notifikasi" (baris 305-308)
   
   Dari `ProjectManagerStack` langsung:
   - `IssueHistoryScreen` (baris 313-316)
   - `AttendanceHistoryScreen` (baris 318-322)
   - `TeamAttendanceScreen` (baris 324-327)
   - `FieldUnitsScreen` (baris 328)
   - `FieldUnitDetailScreen` (baris 329)
   - `FieldMilestonesScreen` (baris 330)
   - `MilestoneListScreen` - di-stack sebagai "MilestoneList" (baris 331)
   - `FieldIssuesScreen` (baris 332)
   - `FieldDailyReportScreen` (baris 333)
   - `FieldAttendanceScreen` (baris 334)

4. **Apakah ada screen di kedua folder yang tidak dipanggil sama sekali di navigator (orphan screen)?**
   
   Ya, screen berikut adalah orphan (tidak dipanggil di navigator):
   - `src/screens/pengawas/MilestoneListScreen.tsx` - **TIDAK ADA FILE** (mungkin tidak ada/duplikat)
   - `src/screens/pengawas/FieldUpdateHistoryScreen.tsx` - tidak dipanggil (ada `UpdateHistoryScreen` di field-app)
   - `src/screens/field-app/ProjectSelectScreen.tsx` - tidak ada di FieldStackParamList
   - `src/screens/field-app/UnitDetailScreen.tsx` - hanya dipanggil sebagai "UnitDetailField"
   - `src/screens/pengawas/FieldUnitsScreen.tsx` - hanya dipanggil di ProjectManagerStack, bukan di FieldStack

### 1b. Duplikasi Screen

**Perbandingan `MilestoneListScreen`:**

| Aspek | `pengawas/` | `field-app/` |
|-------|-----------|------------|
| Status | **File tidak ditemukan** | File ada di `field-app` |
| Catatan | - | Dipanggil di FieldStack sebagai "MilestoneList" |

**Kesimpulan:** Hanya ada satu file `MilestoneListScreen.tsx` di folder `field-app/`, yang dipanggil oleh navigator. File di `pengawas/` mungkin tidak pernah ada atau sudah dihapus.

---

**Perbandingan `FieldUpdateHistoryScreen.tsx` (pengawas) vs `UpdateHistoryScreen.tsx` (field-app):**

| Aspek | `pengawas/FieldUpdateHistoryScreen.tsx` | `field-app/UpdateHistoryScreen.tsx` |
|------|--------------------------------------|----------------------------------|
| Fungsi | Menampilkan riwayat update milestone | Menampilkan riwayat pembaruan milestone |
| Data source | `getFieldDailyReports` (belum dibaca) | `getUnitMilestones` dengan filter status COMPLETED |
| Navigasi | Tidak jelas | Di-stack sebagai "UpdateHistoryField" di FieldTabs |
| API call | `getFieldDailyReports` | `getUnitMilestones` |

**Kesimpulan:** Kedua file berbeda jauh. `field-app/UpdateHistoryScreen.tsx` lebih lengkap dan terhubung ke navigator. `pengawas/FieldUpdateHistoryScreen.tsx` mungkin tidak terhubung atau memiliki tujuan berbeda (laporan harian vs milestone update).

---

**Perbandingan `FieldUnitsScreen.tsx` (pengawas) vs `UnitSelectScreen.tsx` (field-app):**

| Aspek | `pengawas/FieldUnitsScreen.tsx` | `field-app/UnitSelectScreen.tsx` |
|------|------------------------------|--------------------------------|
| Fungsi | Monitoring semua unit di proyek | Pemilihan unit untuk melihat milestone |
| Data source | `getFieldUnits`, `getProjectOptions` | `getFieldUnits` |
| Navigasi | Dipanggil di ProjectManagerStack | Dipanggil di FieldStack |
| Props | Tidak ada projectId required | Menerima projectId dari route params |
| Action | View-only | Navigate ke MilestoneList saat dipilih |

**Kesimpulan:** Screen ini **berbeda secara fungsional**. `FieldUnitsScreen` untuk monitoring PM, `UnitSelectScreen` untuk pemilihan unit engineer. Keduanya dipakai masing-masing oleh role yang berbeda.

---

## 2. Detail Screen yang Belum Terhubung API

### 1. `src/screens/pengawas/TeamManagementScreen.tsx`

- **Data yang ditampilkan:** Daftar tim engineer dengan nama, role, status aktif, dan kehadiran hari ini
- **Sumber data:** Mock data inline di dalam `loadTeamData()` (baris 39-43)
- **API yang belum terhubung:** Tidak ada fungsi API yang dipanggil
- **Endpoint yang ideal:** `GET /mobile/field/team` atau `GET /mobile/projects/{id}/engineers`

### 2. `src/screens/pengawas/TeamAttendanceScreen.tsx`

- **Data yang ditampilkan:** Absensi tim engineer (kehadiran, terlambat, izin)
- **Sumber data:** Mock data inline di dalam `loadTeamData()` (baris 124-162) + `getFieldAttendanceHistory` untuk history tiap member
- **API yang belum terhubung:** Data engineer tidak ada di API
- **Endpoint yang ideal:** `GET /mobile/field/team/attendance` atau `GET /mobile/projects/{id}/attendance`

### 3. `src/screens/pengawas/ProjectReportsScreen.tsx`

- **Data yang ditampilkan:** Laporan harian engineer dikelompokkan per nama engineer
- **Sumber data:** `getFieldDailyReports(auth, { month })` API/mock + mock fallback inline (baris 38-45)
- **API yang terhubung:** Sudah terhubung ke `getFieldDailyReports`
- **Issue:** Data engineer names hardcoded di baris 38-39 (["Rizky Wahyudi", "Budi Engineer", "Citra Engineer"]) - seharusnya dari API
- **Endpoint yang ideal:** `GET /mobile/projects/{id}/reports` dengan data engineer dari API

### 4. `src/screens/pengawas/ApprovalScreen.tsx`

- **Data yang ditampilkan:** Antrian approval milestone dan issue
- **Sumber data:** Mock data inline di dalam `loadApprovals()` (baris 42-63)
- **API yang belum terhubung:** Tidak ada API approval yang dipanggil
- **Endpoint yang ideal:** `GET /mobile/field/approvals` + `PATCH /mobile/field/approvals/{id}`

### 5. `src/screens/pengawas/FieldIssuesScreen.tsx`

- **Data yang ditampilkan:** Daftar kendala lapangan dengan filter pencarian, status, dan urgensi
- **Sumber data:** `getFieldIssues(auth)` + `getProjectOptions(auth)` (API/mock) - sudah terhubung
- **API yang terhubung:** Sudah terhubung ke `getFieldIssues` dan `createFieldIssue`, `changeIssueStatus`
- **Status:** ✅ Sudah terhubung ke API (dengan mock fallback)

### 6. `src/screens/pengawas/FieldUnitDetailScreen.tsx`

- **Data yang ditampilkan:** Detail unit + milestone list
- **Sumber data:** `getFieldUnits(auth)` + `getUnitMilestones(auth, unitId)` (API/mock) - sudah terhubung
- **API yang terhubung:** Sudah terhubung ke `getFieldUnits` dan `getUnitMilestones`
- **Status:** ✅ Sudah terhubung ke API (dengan mock fallback)

### 7. `src/screens/customer/TicketDetailScreen.tsx`

- **Data yang ditampilkan:** Detail tiket + thread percakapan (replies)
- **Sumber data:** `getCustomerSupportData` lalu filter berdasarkan `ticketId` (mock)
- **API yang belum terhubung:** Tidak ada endpoint spesifik untuk fetch satu tiket
- **Endpoint yang ideal:** `GET /mobile/customer/support/tickets/{ticketId}`

### 8. `src/screens/field-app/UnitSelectScreen.tsx`

- **Data yang ditampilkan:** Daftar unit untuk dipilih
- **Sumber data:** `getFieldUnits` API/mock (terhubung)
- **API yang sudah terhubung:** Sudah terhubung ke `getFieldUnits`
- **Status:** ✅ Sudah terhubung

### 9. `src/screens/field-app/UpdateHistoryScreen.tsx`

- **Data yang ditampilkan:** Riwayat milestone yang sudah selesai
- **Sumber data:** `getUnitMilestones` dengan filter status COMPLETED (API/mock)
- **API yang sudah terhubung:** Sudah terhubung
- **Status:** ✅ Sudah terhubung

---

## 3. Detail Mekanisme Upload Foto

### `src/screens/field-app/MilestoneUpdateScreen.tsx`

**Alur upload foto saat ini:**
1. Pengguna menekan tombol "Ambil Foto Bukti" atau "Tambah Foto"
2. Navigasi ke `PhotoCaptureScreen` lewat `setCaptureCallback`
3. Foto dipilih/diambil, kemudian callback dipanggil dengan array URI
4. URI disimpan di state `selectedPhotoUris`
5. Saat submit, loop semua URI dan panggil `uploadPhoto(uri, auth)` satu per satu
6. Hasil upload (URL) dikumpulkan ke array `photoUrls`
7. Kirim ke `submitMilestoneUpdate` dengan payload berisi `photoUrls`

**Endpoint upload:**
```typescript
// src/services/media.ts baris 108-126
fetch(`${process.env.EXPO_PUBLIC_API_BASE_URL}/upload`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${auth.token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ uri }),
})
```

**Format data yang dikirim:**
- Tidak menggunakan base64 atau multipart
- Mengirim `{ uri: string }` dalam JSON body
- Format ini mungkin tidak optimal untuk upload file sebenarnya

### `src/services/media.ts`

**Fungsi yang ada:**
1. `capturePhoto()` - Buka kamera dan ambil foto tunggal
2. `pickImages(options)` - Pilih gambar dari galeri
3. `uploadPhoto(uri, auth)` - Upload ke `/upload` endpoint
4. `uploadPhotoForPayment(uri, auth, maxSizeBytes)` - Upload khusus untuk bukti pembayaran ke `/mobile/customer/payments/upload`
5. `downloadDocument(url, fileName)` - Download dan share dokumen PDF

**Format output:**
- `capturePhoto()` dan `pickImages()` mengembalikan `string` atau `string[]` (URI lokal)
- `uploadPhoto()` mengembalikan `{ url: string } | null`
- `downloadDocument()` mengembalikan `{ success: boolean; message: string }`

### `src/screens/field-app/PhotoCaptureScreen.tsx`

**Apa yang terjadi setelah foto diambil:**
1. Pengguna pilih "Kamera" → `takePhoto()` → `capturePhoto()` → URI disimpan ke state
2. Pengguna pilih "Galeri" → `pickFromGallery()` → `pickImages()` → URI disimpan ke state
3. Saat "Gunakan Foto" ditekan → `consumeCaptureCallback()` mengambil callback yang tersimpan
4. Callback dipanggil dengan array URI terpilih
5. `navigation.goBack()` untuk kembali ke screen sebelumnya (MilestoneUpdateScreen)

---

## 4. Detail Mekanisme Download Dokumen

### `src/screens/customer/CustomerDocumentsScreen.tsx`

**Bagaimana tombol download bekerja:**
1. User menekan tombol "Unduh Dokumen" pada item dokumen
2. `handleDownload(item)` dipanggil
3. Memanggil `downloadDocument(document.url, document.title)`
4. Fungsi download menggunakan `FileSystem.downloadAsync()` ke folder downloads
5. Setelah selesai, `Sharing.shareAsync()` untuk membuka/membagikan file

**URL dokumen di mock data:**
```typescript
// src/services/mock-data.ts baris 403-430
{
  id: "doc-1",
  title: "SPK Unit MG-A12",
  url: "https://example.com/docs/spk-mg-a12.pdf",
  // ...
}
```
URL menggunakan contoh (`example.com`), bukan URL asli.

**Library yang digunakan:**
- `expo-file-system` - Untuk download file
- `expo-sharing` - Untuk share/open file hasil download

**Feedback ke user:**
- Alert sukses saat download berhasil
- Alert error saat gagal
- Loading indicator selama proses download

---

## 5. Detail Sistem Offline Queue

### `src/hooks/useOfflineQueue.ts`

**Tipe operasi di queue:**
```typescript
// src/types/index.ts baris 161-172
export type PendingQueueItem = {
  id: string;
  type: "MILESTONE_UPDATE";
  payload: {
    milestoneId: string;
    status: Milestone["status"];
    note?: string;
    photoUrl?: string;
    photoUrls?: string[];
  };
  createdAt: string;
};
```
Hanya ada satu tipe: `"MILESTONE_UPDATE"`

**Struktur data dalam queue:**
- `id` - Unique identifier queue item
- `type` - Tipe operasi (hanya MILESTONE_UPDATE)
- `payload` - Data milestone yang akan diupdate
- `createdAt` - Timestamp pembuatan

**Kapan dan bagaimana queue diproses ulang:**
```typescript
// Baris 73-77
useEffect(() => {
  if (isConnected && queueCount > 0 && auth) {
    void flushQueue(auth);
  }
}, [isConnected, queueCount, flushQueue, auth]);
```
- Queue diproses otomatis saat `isConnected` true dan ada item di queue
- Fungsi `flushQueue()` mengirim semua item ke API

**Retry limit / error handling:**
- Tidak ada retry limit
- Item yang gagal diproses tetap di queue (ditambah ke `remaining`)
- Queue akan dicoba terus-menerus sampai berhasil

**Screen yang menggunakan hook ini:**
- `MilestoneUpdateScreen.tsx` - menggunakan `enqueueMilestone` untuk menyimpan update saat offline

---

## 6. Detail Flow Autentikasi & Biometrik

### `src/hooks/useAuth.tsx`

**Field object `auth`:**
```typescript
// src/types/index.ts baris 3-13
export type AuthState = {
  token: string;
  user: AuthUser;
};

export type AuthUser = {
  id: string;
  fullName: string;
  email: string;
  role: Role;
};
```

**Alur biometric login:**
1. `LoginScreen` mengecek hardware biometrik via `LocalAuthentication.hasHardwareAsync()` dan `isEnrolledAsync()`
2. Jika tersedia & ada credential tersimpan, tombol "Masuk dengan Biometrik" muncul
3. User menekan tombol → `handleBiometricSignIn()` dipanggil
4. `LocalAuthentication.authenticateAsync()` menampilkan prompt biometrik
5. Jika sukses, `setSession(storedAuth)` dipanggil untuk restore session

**Apa yang disimpan di SecureStore vs AsyncStorage:**
- **SecureStore:**
  - `simdp_auth_v1` - AuthState (token + user info)
  - `simdp-biometric-credential` - { credentialId, publicKey }
- **AsyncStorage:**
  - `simdp-mobile-offline-queue` - Array PendingQueueItem
  - `simdp-mobile-auth-inactive-at` - Timestamp untuk auto-lock

**Mekanisme auto-lock:**
```typescript
// Baris 92-123
AppState.addEventListener("change", (nextState) => {
  if (nextState === "background" || nextState === "inactive") {
    setAuthInactiveAt(Date.now());
  }
  if (nextState === "active") {
    // Cek jika sudah lebih dari AUTO_LOCK_TIMEOUT_MS (15 menit)
    if (Date.now() - timestamp >= AUTO_LOCK_TIMEOUT_MS) {
      clearStoredAuth();
      setAuth(null);
    }
  }
});
```

**Refresh token mechanism:**
- Tidak ada refresh token
- Jika auto-lock terpicu, user harus login ulang
- Tidak ada verifikasi token expired di API call

---

## 7. Struktur TypeScript Types

```typescript
// src/types/index.ts

export type Role = "CUSTOMER" | "SITE_ENGINEER" | "PROJECT_MANAGER";

export type AuthUser = {
  id: string;
  fullName: string;
  email: string;
  role: Role;
};

export type AuthState = {
  token: string;
  user: AuthUser;
};

export type ProjectSummary = {
  id: string;
  name: string;
  totalUnits: number;
  progress: number;
  milestoneDeadlineAlerts: number;
};

export type Unit = {
  id: string;
  projectId: string;
  code: string;
  typeName: string;
  status: "NOT_STARTED" | "IN_PROGRESS" | "DONE";
  progress: number;
};

export type MilestonePhoto = {
  id: string;
  url: string;
  caption: string;
  createdAt: string;
};

export type MilestoneChecklistItem = {
  id: string;
  milestoneId: string;
  name: string;
  description?: string;
  orderNo: number;
  isCompleted: boolean;
  completedAt?: string;
};

export type Milestone = {
  id: string;
  unitId: string;
  name: string;
  orderNo: number;
  targetDate: string;
  actualDate?: string;
  status: "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";
  note?: string;
  photos: MilestonePhoto[];
  checklist: MilestoneChecklistItem[];
  checklistCompleted: number;
  checklistTotal: number;
};

export type IssueItem = {
  id: string;
  projectId: string;
  unitId?: string;
  title: string;
  description: string;
  category: "Kualitas Pekerjaan" | "Jadwal Molor" | "Cuaca" | "Akses Lokasi" | "Lainnya";
  urgency: "RENDAH" | "SEDANG" | "TINGGI" | "KRITIS";
  status: "BARU" | "SEDANG_DITANGANI" | "SELESAI";
  reporterName: string;
  recommendation?: string;
  photoUrls?: string[];
  createdAt: string;
};

export type NotificationItem = {
  id: string;
  role: Role;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
  type?: "issue_update" | "milestone_update" | "deadline_alert" | "payment_confirmed" | "document_ready";
  data?: {
    route?: string;
    unitId?: string;
    projectId?: string;
  };
};

export type InvoiceItem = {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  status: "BELUM_BAYAR" | "JATUH_TEMPO" | "TERLAMBAT" | "MENUNGGU_VERIFIKASI" | "LUNAS";
};

export type PaymentItem = {
  id: string;
  invoiceId: string;
  amount: number;
  method: "TRANSFER" | "VA" | "QRIS";
  status: "DIKONFIRMASI" | "MENUNGGU_VERIFIKASI";
  proofUrl?: string;
  paidAt: string;
};

export type BillingSummary = {
  totalPrice: number;
  paid: number;
  outstanding: number;
  paymentScheme: string;
  monthlyInstallment: number;
};

export type DocumentItem = {
  id: string;
  title: string;
  category: "Pra-pembelian" | "Transaksi" | "Kepemilikan" | "Serah Terima";
  status: "TERSEDIA" | "SEDANG_DIPROSES" | "BELUM_TERSEDIA";
  url?: string;
};

export type TicketItem = {
  id: string;
  category: "Progres" | "Kualitas Bangunan" | "Dokumen" | "Tagihan" | "Lainnya";
  subject: string;
  description: string;
  status: "BARU" | "SEDANG_DITANGANI" | "SELESAI" | "DITUTUP";
  photoUrls?: string[];
  createdAt: string;
  replies?: TicketReply[];
};

export type TicketReply = {
  id: string;
  ticketId: string;
  sender: string;
  senderRole: "CUSTOMER" | "CS_AGENT" | "ADMIN";
  message: string;
  createdAt: string;
  photoUrl?: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type CustomerOverview = {
  unit: Unit;
  nextInvoice?: InvoiceItem;
  unreadNotifications: number;
};

export type PendingQueueItem = {
  id: string;
  type: "MILESTONE_UPDATE";
  payload: {
    milestoneId: string;
    status: Milestone["status"];
    note?: string;
    photoUrl?: string;
    photoUrls?: string[];
  };
  createdAt: string;
};

export type AttendanceStatus = "HADIR" | "TERLAMBAT" | "IZIN" | "SAKIT" | "ALPHA";

export type AttendanceItem = {
  id: string;
  userId: string;
  userName: string;
  date: string;
  checkInTime?: string;
  checkOutTime?: string;
  status: AttendanceStatus;
  notes?: string;
  location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  createdAt: string;
};

export type DailyReport = {
  id: string;
  userId: string;
  userName: string;
  date: string;
  projectId?: string;
  unitId?: string;
  summary: string;
  activities: string[];
  issues: string[];
  weather: "CERAH" | "MENDUNG" | "HUJAN" | "BADAI";
  temperature?: number;
  photoUrls: string[];
  isDraft: boolean;
  createdAt: string;
  updatedAt: string;
};

export type AttendanceSummary = {
  totalDays: number;
  presentDays: number;
  lateDays: number;
  permissionDays: number;
  sickDays: number;
  alphaDays: number;
  attendanceRate: number;
};

export interface HandoverChecklistItem {
  id: string;
  label: string;
  description: string;
  isCompleted: boolean;
  completedAt?: string;
}

export interface HandoverInfo {
  unitId: string;
  plannedDate: string;
  actualDate?: string;
  status: 'SCHEDULED' | 'READY' | 'COMPLETED' | 'DELAYED';
  checklist: HandoverChecklistItem[];
};
```

---

## 8. Detail Mock Data untuk Validasi Kontrak API

### User (Mock)
```typescript
// mockUsers array di mock-data.ts
{
  id: "u-engineer-1",
  fullName: "Rizky Wahyudi",
  email: "engineer@simdp.local",
  role: "SITE_ENGINEER",
  password: "Password123!",
}
// AuthState yang dihasilkan:
{
  token: "mock-token-site_engineer-u-engineer-1",
  user: {
    id: "u-engineer-1",
    fullName: "Rizky Wahyudi",
    email: "engineer@simdp.local",
    role: "SITE_ENGINEER"
  }
}
```

### Project
```typescript
// projects array di mock-data.ts
{
  id: "project-1",
  name: "Cluster Magnolia"
}
```

### Unit
```typescript
// units array di mock-data.ts
{
  id: "unit-1",
  projectId: "project-1",
  code: "MG-A12",
  typeName: "Tipe 45/90",
  status: "IN_PROGRESS",
  progress: 65,
}
```

### Milestone
```typescript
// milestones array di mock-data.ts
{
  id: "mil-1",
  unitId: "unit-1",
  name: "Pondasi",
  orderNo: 1,
  targetDate: "2026-03-10",
  actualDate: "2026-03-09",
  status: "COMPLETED",
  note: "Selesai sesuai gambar kerja",
  photos: [
    {
      id: "photo-1",
      url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5",
      caption: "Pondasi sisi depan",
      createdAt: "2026-03-09T08:00:00.000Z"
    }
  ],
  checklist: [
    { id: "check-1-1", milestoneId: "mil-1", name: "Pembersihan lahan", description: "Bersihkan area pondasi", orderNo: 1, isCompleted: true, completedAt: "2026-03-01T09:00:00.000Z" },
    { id: "check-1-2", milestoneId: "mil-1", name: "Pemasangan formwork", description: "Pasang formwork pondasi", orderNo: 2, isCompleted: true, completedAt: "2026-03-02T10:00:00.000Z" },
    { id: "check-1-3", milestoneId: "mil-1", name: "Pengecoran beton", description: "Lakukan pengecoran pondasi", orderNo: 3, isCompleted: true, completedAt: "2026-03-08T15:00:00.000Z" },
    { id: "check-1-4", milestoneId: "mil-1", name: "Pelelehan dan pengecekan", description: "Pelelehan beton selama 7 hari", orderNo: 4, isCompleted: true, completedAt: "2026-03-09T08:00:00.000Z" }
  ],
  checklistCompleted: 4,
  checklistTotal: 4,
}
```

### Issue
```typescript
// issues array di mock-data.ts
{
  id: "issue-1",
  projectId: "project-1",
  unitId: "unit-1",
  title: "Retak rambut area dapur",
  description: "Ditemukan retak rambut pada dinding belakang dapur.",
  category: "Kualitas Pekerjaan",
  urgency: "SEDANG",
  status: "SEDANG_DITANGANI",
  reporterName: "Rizky Wahyudi",
  recommendation: "Tambah curing dan cek campuran plester",
  createdAt: "2026-04-08T08:00:00.000Z",
}
```

### AttendanceRecord
```typescript
// attendanceRecords array di mock-data.ts
{
  id: "att-1",
  userId: "u-engineer-1",
  userName: "Rizky Wahyudi",
  date: "2026-05-16",
  checkInTime: "07:45",
  checkOutTime: "17:00",
  status: "HADIR",
  location: {
    latitude: -6.2088,
    longitude: 106.8456,
    address: "Cluster Magnolia, Blok A",
  },
  createdAt: "2026-05-16T07:45:00.000Z",
}
```

### DailyReport
```typescript
// dailyReports array di mock-data.ts
{
  id: "dr-1",
  userId: "u-engineer-1",
  userName: "Rizky Wahyudi",
  date: "2026-05-16",
  projectId: "project-1",
  summary: "Progres struktur lantai 2 Unit MG-A12 mencapai 75%",
  activities: [
    "Pemeriksaan pondasi blok A",
    "Quality check pengecoran balok",
    "Koordinasi dengan mandor kontraktor"
  ],
  issues: ["Material besi terlambat 1 hari"],
  weather: "CERAH",
  temperature: 32,
  photoUrls: [
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd"
  ],
  isDraft: false,
  createdAt: "2026-05-16T17:30:00.000Z",
  updatedAt: "2026-05-16T17:30:00.000Z",
}
```

### Invoice
```typescript
// invoices array di mock-data.ts
{
  id: "inv-1",
  name: "Termin 1",
  amount: 250000000,
  dueDate: "2026-01-10",
  status: "LUNAS",
}
```

### Document
```typescript
// documents array di mock-data.ts
{
  id: "doc-1",
  title: "SPK Unit MG-A12",
  category: "Pra-pembelian",
  status: "TERSEDIA",
  url: "https://example.com/docs/spk-mg-a12.pdf",
}
```

### Ticket
```typescript
// tickets array di mock-data.ts
{
  id: "ticket-1",
  category: "Progres",
  subject: "Konfirmasi jadwal pengecatan",
  description: "Mohon info estimasi jadwal pengecatan interior.",
  status: "SEDANG_DITANGANI",
  createdAt: "2026-04-02T08:30:00.000Z",
  replies: [
    // TicketReply items
  ],
}
```

---

## 9. Environment & Build Configuration

### `app.json`

```json
{
  "expo": {
    "name": "SIMDP Mobile",
    "slug": "simdp-mobile",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#e5f1f0"
    },
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.simdp.mobile",
      "buildNumber": "1.0.0"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/icon.png",
        "backgroundColor": "#e5f1f0"
      },
      "package": "com.simdp.mobile",
      "versionCode": 1
    }
  }
}
```

**Nama aplikasi:** SIMDP Mobile
**Bundle ID:** com.simdp.mobile
**Versi:** 1.0.0

**Permissions:** Tidak ada konfigurasi permissions di `app.json`. Permissions untuk kamera, lokasi, notifikasi dihandle runtime via `expo-image-picker`, `expo-location`, `expo-notifications`.

**Konfigurasi Android/iOS:** Hanya konfigurasi icon dan identifier dasar. Tidak ada konfigurasi khusus.

### `.env.example`

```
EXPO_PUBLIC_API_BASE_URL="http://localhost:4000"
EXPO_PUBLIC_APP_NAME="SIMDP Mobile"
EXPO_PUBLIC_WHATSAPP_NUMBER="628123456789"
METRO_PORT=8082
```

**Environment variable yang dibutuhkan:**
1. `EXPO_PUBLIC_API_BASE_URL` - URL backend API
2. `EXPO_PUBLIC_APP_NAME` - Nama aplikasi
3. `EXPO_PUBLIC_WHATSAPP_NUMBER` - Nomor WhatsApp CS untuk contact
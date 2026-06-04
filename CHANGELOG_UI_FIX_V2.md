# CHANGELOG - UI Fix V2 Remediation

## Summary
Comprehensive UI remediation for SIMDP Mobile v1.1 based on design specifications and audit findings.

| ID | File | Perubahan | Sumber | Status | Keputusan |
|----|------|-----------|--------|--------|-----------|
| A-01 | mobile/src/navigation/AppNavigator.tsx | Tab bar height 56→60px, padding adjusted | Spec §6.1 | ✅ Done | Match spec exactly |
| A-02 | Multiple screens | Progress bar color #1f7f8a→#1a6d78 (primary) | Spec §6.2 + Audit | ✅ Done | Use brand color token |
| A-03 | mobile/src/screens/pengawas/FieldNotificationsScreen.tsx | Routing via data.route payload | Spec §5.4 | ✅ Done | Replace string-matching |
| B-01 | mobile/src/theme/colors.ts, mobile/src/utils/dateUtils.ts | Added overdue visual state | Gap Critical | ✅ Done | Add overdue tokens + helper |
| B-02 | mobile/src/hooks/useThemeColors.ts | Dark mode infrastructure | Spec §6.2 Dark Mode | ✅ Done | Infrastructure only, per-screen adoption next sprint |
| C-01 | mobile/src/screens/shared/LoginScreen.tsx | Demo block wrapped in __DEV__ | Out-of-Spec | ✅ Done | Production security |
| C-02 | mobile/src/screens/customer/CustomerHomeScreen.tsx | Quick action labels | Out-of-Spec | PENDING_PO | Needs PO decision |
| C-03 | mobile/src/screens/pengawas/FieldHomeScreen.tsx | No push notification banner found | Out-of-Spec | N/A | Banner not in code |
| D-01 | mobile/src/components/UrgencyBadge.tsx | Updated outline & icons per spec | Audit | ✅ Done | KRITIS=1.5px, TINGGI=1px |
| D-02 | mobile/src/utils/dateUtils.ts | formatRelativeDate helper | Audit | ✅ Already Present | Enhanced with overdue helper |
| D-03 | mobile/src/theme/typography.ts | Font weights 700→600 | Spec vs Audit | ✅ Done | Compromise 600 for less heaviness |

## Decision Log

**KEPUTUSAN A-01**: Use 60px tab bar height with proportional paddingTop/paddingBottom — alasan: iOS safe area compatibility.

**KEPUTUSAN A-02**: Replace all #1f7f8a teal variants with colors.primary (#1a6d78) — alasan: brand consistency per spec §6.2.

**KEPUTUSAN A-03**: Use data.route payload for notification routing with fallback to type field — alasan: per spec §5.4, more robust than string-matching.

**KEPUTUSAN B-01**: Define overdue colors matching danger palette — alasan: B-01 is a critical gap requiring visual distinction.

**KEPUTUSAN B-02**: Infrastructure only (colors + hook) — alasan: Per-screen adoption is next sprint scope.

**KEPUTUSAN C-01**: __DEV__ guard for demo credentials — alasan: Security concern, will not appear in production builds.

**KEPUTUSAN C-02**: PENDING_PO — alasan: Spec says 3 items, code has 4; requires product owner decision.

**KEPUTUSAN D-01**: KRITIS=1.5px borderWidth, TINGGI=1px borderWidth — alasan: Audit finding about visual distinction.

**KEPUTUSAN D-03**: Typo weights 700→600 — alasan: Compromise between spec bold (700) and audit recommendation (500/regular).
import React, { useCallback, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";

import { Badge, Card, EmptyState, ScreenShell, Skeleton, SkeletonList, SlideInView, TextButton, SectionTitle, StatusBanner } from "../../components/ui";
import { MetricCard } from "../../components/MetricCard";
import { mockCriticalIssues, mockPendingMilestones } from "../../services/mock-data";
import { useAuth } from "../../hooks/useAuth";
import { getFieldProjects } from "../../services/api";
import { ProjectSummary, IssueItem, Milestone } from "../../types";
import { inferBannerTone } from "../../utils/format";
import { c } from "../../theme/colors";

export function ProjectDashboardScreen(): React.JSX.Element {
  const { auth, signOut } = useAuth();
  const navigation = useNavigation();

  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [criticalIssues, setCriticalIssues] = useState<IssueItem[]>([]);
  const [pendingMilestones, setPendingMilestones] = useState<Milestone[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [banner, setBanner] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

const loadData = useCallback(async () => {
     if (!auth) {
       return;
     }

     const projectData = await getFieldProjects(auth);
     setProjects(projectData);

     setCriticalIssues(mockCriticalIssues.filter((i) => i.urgency === "TINGGI" || i.urgency === "KRITIS"));
     setPendingMilestones(mockPendingMilestones.filter((m) => m.status !== "COMPLETED"));
   }, [auth]);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;

      (async () => {
        setIsLoading(true);
        setBanner(null);
        try {
          await loadData();
        } catch (error) {
          if (!cancelled) {
            setBanner(error instanceof Error ? error.message : "Gagal memuat dashboard proyek");
          }
        } finally {
          if (!cancelled) {
            setIsLoading(false);
          }
        }
      })();

      return () => {
        cancelled = true;
      };
    }, [loadData])
  );

  const goToApproval = useCallback(() => {
    (navigation as { navigate: (name: string) => void }).navigate("Approval");
  }, [navigation]);

  const goToIssues = useCallback(() => {
    (navigation as { navigate: (name: string) => void }).navigate("Kendala");
  }, [navigation]);

  const goToTeam = useCallback(() => {
    (navigation as { navigate: (name: string) => void }).navigate("Team");
  }, [navigation]);

  return (
    <ScreenShell
      title="Dashboard Proyek"
      refreshing={isRefreshing}
      onRefresh={async () => { setIsRefreshing(true); setBanner(null); try { await loadData(); } catch (e) { setBanner(e instanceof Error ? e.message : "Gagal memuat dashboard proyek"); } finally { setIsRefreshing(false); } }}
      subtitle={auth ? `${auth.user.fullName} • Project Manager` : ""}
rightAction={<TextButton label="Logout" onPress={() => void signOut()} />}
     >
<View style={styles.highlightRow}>
          <MetricCard label="Total Proyek" value={projects.length} animate />
          <MetricCard label="Kendala Kritis" value={criticalIssues.length} animate tone={criticalIssues.length > 0 ? "danger" : "success"} />
          <MetricCard label="Menunggu Approval" value={pendingMilestones.length} animate />
        </View>

      <Card>
        <SectionTitle title="Aksi Cepat" caption="Akses fitur manajemen proyek" />
        <View style={styles.quickActionGrid}>
          <Pressable
            onPress={goToApproval}
            style={({ pressed }) => [styles.quickActionBtn, pressed && styles.quickActionBtnPressed]}
          >
            <Text style={styles.quickActionTitle}>Approval</Text>
            <Text style={styles.quickActionCaption}>Review milestone & laporan</Text>
          </Pressable>

          <Pressable
            onPress={goToIssues}
            style={({ pressed }) => [styles.quickActionBtn, pressed && styles.quickActionBtnPressed]}
          >
            <Text style={styles.quickActionTitle}>Kendala</Text>
            <Text style={styles.quickActionCaption}>Kelola semua kendala</Text>
          </Pressable>

<Pressable
             onPress={goToTeam}
             style={({ pressed }) => [styles.quickActionBtn, pressed && styles.quickActionBtnPressed]}
           >
             <Text style={styles.quickActionTitle}>Tim</Text>
             <Text style={styles.quickActionCaption}>Kelola engineer</Text>
           </Pressable>

           <Pressable
             onPress={() => (navigation as { navigate: (name: string) => void }).navigate("FieldUnits")}
             style={({ pressed }) => [styles.quickActionBtn, pressed && styles.quickActionBtnPressed]}
           >
             <Text style={styles.quickActionTitle}>Unit</Text>
             <Text style={styles.quickActionCaption}>Lihat semua unit</Text>
           </Pressable>

           <Pressable
             onPress={() => (navigation as { navigate: (name: string) => void }).navigate("FieldMilestones")}
             style={({ pressed }) => [styles.quickActionBtn, pressed && styles.quickActionBtnPressed]}
           >
             <Text style={styles.quickActionTitle}>Milestone</Text>
             <Text style={styles.quickActionCaption}>Pantau progres pekerjaan</Text>
           </Pressable>
         </View>
       </Card>

{banner ? <StatusBanner message={banner} tone={inferBannerTone(banner)} /> : null}

       <Card>
        <Text style={styles.sectionTitle}>Ringkasan Proyek</Text>
      </Card>

{isLoading ? (
        <>
          <View style={{ flexDirection: "row", gap: 10, marginBottom: 16 }}>
            <Skeleton width="48%" height={80} />
            <Skeleton width="48%" height={80} />
          </View>
          <Skeleton width="100%" height={40} style={{ marginBottom: 8 }} />
          <SkeletonList count={3} />
        </>
      ) : projects.length === 0 ? (
        <EmptyState message="Belum ada proyek yang terdaftar." />
      ) : (
        <View style={styles.projectListWrap}>
          {projects.map((project, index) => (
            <SlideInView
              key={project.id}
              direction="up"
              delay={Math.min(index * 100, 500)}
              duration={400}
            >
              <Card>
                <Text style={styles.projectName}>{project.name}</Text>
                <View style={styles.projectMetaRow}>
                  <Text style={styles.projectMeta}>Unit aktif: {project.totalUnits}</Text>
                  <Text style={styles.projectMeta}>Progres: {project.progress}%</Text>
                </View>
                <View style={styles.progressTrack}>
                  <View style={[styles.progressFill, { width: `${Math.max(4, project.progress)}%` }]} />
                </View>
                <Badge
                  label={`Alert deadline: ${project.milestoneDeadlineAlerts}`}
                  tone={project.milestoneDeadlineAlerts > 0 ? "danger" : "success"}
                />
              </Card>
            </SlideInView>
          ))}
        </View>
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  highlightRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: c.neutral800,
  },
  loadingText: {
    color: c.neutral600,
    fontSize: 14,
  },
  quickActionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  quickActionBtn: {
    flexGrow: 1,
    flexBasis: "48%",
    minHeight: 72,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: c.neutral200,
    backgroundColor: c.neutral50,
    paddingHorizontal: 10,
    paddingVertical: 9,
    justifyContent: "center",
    gap: 2,
  },
  quickActionBtnPressed: {
    opacity: 0.86,
  },
  quickActionTitle: {
    color: c.neutral800,
    fontSize: 13,
    fontWeight: "800",
  },
  quickActionCaption: {
    color: c.neutral600,
    fontSize: 11,
    fontWeight: "600",
  },
  projectListWrap: {
    gap: 10,
  },
  projectName: {
    color: c.neutral800,
    fontSize: 16,
    fontWeight: "800",
  },
  projectMetaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  projectMeta: {
    color: c.neutral600,
    fontSize: 13,
  },
  progressTrack: {
    height: 10,
    borderRadius: 999,
    backgroundColor: c.neutral200,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: c.primary,
  },
});
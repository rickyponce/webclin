import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "expo-router";

export default function Profile() {
  const router = useRouter();
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace("/login"); 
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>👤</Text>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{user?.email}</Text>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f0f9ff", padding: 20 },
  icon: { fontSize: 50, marginBottom: 10 },
  title: { fontSize: 28, fontWeight: "bold", color: "#1e3a8a", marginBottom: 30 },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    width: "90%",
    marginBottom: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  label: { fontSize: 16, fontWeight: "600", color: "#475569" },
  value: { fontSize: 16, color: "#1e293b", marginTop: 5 },
  logoutBtn: { backgroundColor: "#ef4444", padding: 14, borderRadius: 10, width: "80%", alignItems: "center" },
  logoutText: { color: "#fff", fontSize: 18, fontWeight: "600" },
});

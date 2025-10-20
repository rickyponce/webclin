import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.icon}>🏥</Text>
        <Text style={styles.title}>School Clinic App</Text>
        <Text style={styles.subtitle}>Manage student health records easily</Text>

        <TouchableOpacity style={styles.button} onPress={() => router.push("/login")}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.signupBtn]} onPress={() => router.push("/signup")}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#e0f2fe", justifyContent: "center", alignItems: "center", padding: 20 },
  card: { backgroundColor: "#fff", width: "100%", maxWidth: 350, padding: 30, borderRadius: 20, alignItems: "center", elevation: 5 },
  icon: { fontSize: 48, marginBottom: 10 },
  title: { fontSize: 28, fontWeight: "bold", color: "#1e3a8a", marginBottom: 8 },
  subtitle: { fontSize: 14, color: "#475569", marginBottom: 30, textAlign: "center" },
  button: { backgroundColor: "#1e90ff", paddingVertical: 14, borderRadius: 12, marginVertical: 8, width: "80%", alignItems: "center" },
  signupBtn: { backgroundColor: "#16a34a" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});

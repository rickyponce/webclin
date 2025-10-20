// app/delete.jsx
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { db } from "../firebase";
import { doc, deleteDoc } from "firebase/firestore";

export default function DeletePatient() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const handleDelete = async () => {
    await deleteDoc(doc(db, "patients", id));
    router.replace("/patients"); 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚠️ Delete Patient</Text>
      <Text style={styles.warning}>Are you sure you want to delete this patient?</Text>

      <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
        <Text style={styles.deleteText}>Yes, Delete</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelBtn} onPress={() => router.replace("/patients")}>
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#f4f6f9" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  warning: { fontSize: 16, marginBottom: 30, textAlign: "center", color: "#333" },
  deleteBtn: { backgroundColor: "#dc3545", padding: 14, borderRadius: 8, width: "70%", marginBottom: 15 },
  deleteText: { color: "#fff", textAlign: "center", fontWeight: "600" },
  cancelBtn: { backgroundColor: "#6c757d", padding: 14, borderRadius: 8, width: "70%" },
  cancelText: { color: "#fff", textAlign: "center", fontWeight: "600" },
});

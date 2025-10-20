import { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

export default function EditPatient() {
  const { id } = useLocalSearchParams(); // get patient ID from route
  const router = useRouter();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  useEffect(() => {
    const fetchPatient = async () => {
      const patientDoc = await getDoc(doc(db, "patients", id));
      if (patientDoc.exists()) {
        setName(patientDoc.data().name);
        setAge(patientDoc.data().age);
      }
    };
    fetchPatient();
  }, []);

  const handleUpdate = async () => {
    await updateDoc(doc(db, "patients", id), { name, age });
    router.replace("/patients"); // go back after update
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✏️ Edit Patient</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        style={styles.input}
        placeholder="Name"
      />
      <TextInput
        value={age}
        onChangeText={setAge}
        style={styles.input}
        placeholder="Age"
        keyboardType="numeric"
      />
      <TouchableOpacity style={styles.saveBtn} onPress={handleUpdate}>
        <Text style={styles.saveText}>Update Patient</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f4f6f9" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 15, backgroundColor: "#fff" },
  saveBtn: { backgroundColor: "#1e90ff", padding: 14, borderRadius: 8 },
  saveText: { color: "#fff", textAlign: "center", fontWeight: "600" },
});

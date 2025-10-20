// app/patients.jsx
import { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { db } from "../firebase";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [editingId, setEditingId] = useState(null);

  const patientsRef = collection(db, "patients");


  const fetchPatients = async () => {
    const snapshot = await getDocs(patientsRef);
    setPatients(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const savePatient = async () => {
    if (editingId) {
      const patientDoc = doc(db, "patients", editingId);
      await updateDoc(patientDoc, { name, age });
      setEditingId(null);
    } else {
      await addDoc(patientsRef, { name, age });
    }
    setName("");
    setAge("");
    fetchPatients();
  };

  const removePatient = async (id) => {
    const patientDoc = doc(db, "patients", id);
    await deleteDoc(patientDoc);
    fetchPatients();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🩺 Patient Records</Text>

      <TextInput
        placeholder="Patient Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Age"
        value={age}
        onChangeText={setAge}
        style={styles.input}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.saveBtn} onPress={savePatient}>
        <Text style={styles.saveText}>{editingId ? "Update Patient" : "Add Patient"}</Text>
      </TouchableOpacity>

      <FlatList
        data={patients}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardText}>{item.name} ({item.age} yrs)</Text>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => { setEditingId(item.id); setName(item.name); setAge(item.age); }}>
                <Text style={styles.edit}>✏️</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => removePatient(item.id)}>
                <Text style={styles.delete}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f4f6f9" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 10, backgroundColor: "#fff" },
  saveBtn: { backgroundColor: "#1e90ff", padding: 14, borderRadius: 8, marginBottom: 20 },
  saveText: { color: "#fff", textAlign: "center", fontSize: 16, fontWeight: "600" },
  card: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#fff", padding: 14, borderRadius: 10, marginBottom: 10, elevation: 2 },
  cardText: { fontSize: 16, fontWeight: "500" },
  actions: { flexDirection: "row", gap: 10 },
  edit: { fontSize: 18, color: "#28a745", marginHorizontal: 10 },
  delete: { fontSize: 18, color: "#dc3545" },
});

import { useRouter } from "expo-router";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { db } from "../firebase";

export default function Home() {
  const [records, setRecords] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCondition, setNewCondition] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [day, setDay] = useState("");
  const router = useRouter();

  const fetchRecords = async () => {
    const querySnapshot = await getDocs(collection(db, "records"));
    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setRecords(data);
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleSave = async () => {
    if (!newName || !newCondition) return;

    let recordDate = date;
    let recordTime = time;
    let recordDay = day;

    if (!editingId) {
      const now = new Date();
      recordDate = now.toLocaleDateString();
      recordTime = now.toLocaleTimeString();
      recordDay = now.toLocaleDateString("en-US", { weekday: "long" });
    }

    if (editingId) {
      const recordRef = doc(db, "records", editingId);
      await updateDoc(recordRef, {
        name: newName,
        condition: newCondition,
        date: recordDate,
        time: recordTime,
        day: recordDay,
      });
    } else {
      await addDoc(collection(db, "records"), {
        name: newName,
        condition: newCondition,
        date: recordDate,
        time: recordTime,
        day: recordDay,
      });
    }

    setNewName("");
    setNewCondition("");
    setDate("");
    setTime("");
    setDay("");
    setEditingId(null);
    setModalVisible(false);
    fetchRecords();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "records", id));
    fetchRecords();
  };

  const handleEdit = (record) => {
    setEditingId(record.id);
    setNewName(record.name);
    setNewCondition(record.condition);

    setDate(record.date || "");
    setTime(record.time || "");
    setDay(record.day || "");

    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Student Health Records</Text>

      {/* Add New Record Button */}
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => {
          setEditingId(null);
          setNewName("");
          setNewCondition("");
          const now = new Date();
          setDate(now.toLocaleDateString());
          setTime(now.toLocaleTimeString());
          setDay(now.toLocaleDateString("en-US", { weekday: "long" }));
          setModalVisible(true);
        }}
      >
        <Text style={styles.btnText}>+ Add Record</Text>
      </TouchableOpacity>

      {/* Records List */}
      <FlatList
        data={records}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.recordCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.recordText}>
                {item.name} - {item.condition}
              </Text>
              <Text style={{ fontSize: 12, color: "#555" }}>
                {item.day}, {item.date} - {item.time}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.editBtn}
              onPress={() => handleEdit(item)}
            >
              <Text style={styles.btnText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => handleDelete(item.id)}
            >
              <Text style={styles.btnText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Modal for Add/Edit */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              {editingId ? "Edit Record" : "Add Record"}
            </Text>
            <TextInput
              placeholder="Name"
              style={styles.input}
              value={newName}
              onChangeText={setNewName}
            />
            <TextInput
              placeholder="Condition"
              style={styles.input}
              value={newCondition}
              onChangeText={setNewCondition}
            />
            <TextInput
              placeholder="Date"
              style={styles.input}
              value={date}
              editable={false}
            />
            <TextInput
              placeholder="Time"
              style={styles.input}
              value={time}
              editable={false}
            />
            <TextInput
              placeholder="Day"
              style={styles.input}
              value={day}
              editable={false}
            />
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.btnText}>
                {editingId ? "Update" : "Save"}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#EAF6FF" },
  header: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  recordCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  recordText: { fontSize: 16, flex: 1 },
  addBtn: {
    backgroundColor: "#2196F3",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: "center",
  },
  editBtn: {
    backgroundColor: "#4CAF50",
    padding: 8,
    borderRadius: 5,
    marginRight: 5,
  },
  deleteBtn: {
    backgroundColor: "#E53935",
    padding: 8,
    borderRadius: 5,
  },
  btnText: { color: "#fff", fontWeight: "600" },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  modalBox: {
    width: "90%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    elevation: 5,
  },
  modalTitle: { fontSize: 18, fontWeight: "700", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  saveBtn: {
    backgroundColor: "#16a34a",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  cancelBtn: {
    backgroundColor: "#999",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
});

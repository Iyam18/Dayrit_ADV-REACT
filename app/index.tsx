import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [feedback, setFeedback] = useState("");

  const products = [
    { id: "1", name: "Genesis Crystals" },
    { id: "2", name: "Welkin Moon" },
    { id: "3", name: "Primogems" },
  ];

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>

      <Image
        source={{ uri: "https://4kwallpapers.com/images/walls/thumbs_3t/24133.jpg" }}
        style={styles.image}
      />

      
      <SearchBar value={search} onChangeText={setSearch} />

      <Text style={styles.sectionTitle}>Product List</Text>

      
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>{item.name}</Text>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => Alert.alert("Added", item.name)}
            >
              <Text style={{ color: "white" }}>Add</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      
      <View style={{ marginVertical: 10 }}>
        <Button
          title="Go to Orders"
          onPress={() => router.push("/orders")}
        />
      </View>

      
      <KeyboardAvoidingView behavior="padding">
        <Text style={styles.sectionTitle}>Feedback</Text>

        <TextInput
          placeholder="Enter feedback"
          value={feedback}
          onChangeText={setFeedback}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => Alert.alert("Feedback Sent", feedback)}
        >
          <Text style={{ color: "white" }}>Submit</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>

     
      <View style={{ marginTop: 10 }}>
        <Button title="Show Modal" onPress={() => setModalVisible(true)} />
      </View>

      
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text>This is a modal</Text>
            <Button
              title="Close"
              onPress={() => {
                setModalVisible(false);
                Alert.alert("Modal Closed");
              }}
            />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  image: {
     width: "100%",
   aspectRatio: 16 / 9,
   borderRadius: 10,
   marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginVertical: 10,
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f2f2f2",
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
  },
  addButton: {
    backgroundColor: "green",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginVertical: 10,
  },
  submitButton: {
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
  },
});
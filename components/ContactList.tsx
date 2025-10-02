import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity } from "react-native";
import { Contact } from "./interface";

interface ContactListProps {
  contacts: Contact[];
  onEdit: (contact: Contact) => void;
  onDelete: (id: string) => void;
}

export default function ContactList({
  contacts,
  onEdit,
  onDelete,
}: ContactListProps) {
  return (
    <FlatList
      data={contacts}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.contactCard}
          onPress={() => onEdit(item)}
        >
          <Text style={styles.contactName}>{item.name}</Text>
          <Text style={styles.contactInfo}>{item.phone}</Text>
          <Text style={styles.contactInfo}>{item.email}</Text>
        </TouchableOpacity>
      )}
      ListEmptyComponent={
        <Text style={styles.emptyText}>Không có dữ liệu</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  contactCard: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  contactName: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  contactInfo: {
    fontSize: 14,
    color: "#555",
  },
  actionRow: {
    flexDirection: "row",
    marginTop: 8,
    justifyContent: "flex-end",
  },
  editButton: {
    color: "green",
    marginRight: 16,
    fontWeight: "bold",
  },
  deleteButton: {
    color: "red",
    fontWeight: "bold",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    color: "#777",
  },
});

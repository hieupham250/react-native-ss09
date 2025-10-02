import ContactList from "@/components/ContactList";
import FormModal from "@/components/FormModal";
import Header from "@/components/Header";
import { Contact } from "@/components/interface";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";

export default function ManageContact() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [form, setForm] = useState<Contact>({
    id: "",
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    const loadContacts = async () => {
      const savedContacts = await AsyncStorage.getItem("contacts");
      if (savedContacts) {
        setContacts(JSON.parse(savedContacts));
      }
    };
    loadContacts();
  }, []);

  const saveContacts = async (data: Contact[]) => {
    setContacts(data);
    await AsyncStorage.setItem("contacts", JSON.stringify(data));
  };

  const resetForm = () => {
    setForm({ id: "", name: "", email: "", phone: "" });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.phone) {
      alert("Tên và số điện thoại không được để trống");
      return;
    }
    if (!form.id) {
      const newContact: Contact = {
        id: Date.now().toString(),
        name: form.name,
        email: form.email,
        phone: form.phone,
      };
      const updated = [...contacts, newContact];
      await saveContacts(updated);
      alert("Thêm danh bạ thành công");
    } else {
      const updated = contacts.map((contact: Contact) =>
        contact.id === form.id ? { ...contact, ...form } : contact
      );
      await saveContacts(updated);
      alert("Cập nhật danh bạ thành công");
    }
    resetForm();
    setOpenModal(false);
  };

  const deleteContact = async (id: string) => {
    const filtered = contacts.filter((contact) => contact.id !== id);
    await saveContacts(filtered);
    alert("Xoá danh bạ thành công");
    resetForm();
    setOpenModal(false);
  };
  return (
    <View style={styles.container}>
      <Header openModal={() => setOpenModal(true)} />
      <FormModal
        visible={openModal}
        form={form}
        setForm={setForm}
        onClose={() => {
          resetForm();
          setOpenModal(false);
        }}
        onSubmit={handleSubmit}
        onDelete={deleteContact}
      />
      <ContactList
        contacts={contacts}
        onEdit={(contact) => {
          setForm(contact);
          setOpenModal(true);
        }}
        onDelete={deleteContact}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ccc",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
  },
  addButton: {
    backgroundColor: "#2296f3",
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

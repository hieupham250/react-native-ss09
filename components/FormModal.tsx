import React, { Dispatch, SetStateAction, useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import ConfirmModal from "./ConfirmModal";
import { Contact } from "./interface";

interface ModalProps {
  visible: boolean;
  form: Contact;
  setForm: Dispatch<SetStateAction<Contact>>;
  onClose: () => void;
  onSubmit: () => void;
  onDelete: (id: string) => void;
}

export default function FormModal({
  visible,
  form,
  setForm,
  onClose,
  onSubmit,
  onDelete,
}: ModalProps) {
  const [confirmVisible, setConfirmVisible] = useState(false);
  if (!visible) return null;

  return (
    <Modal>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>
              {!form.id ? "Thêm danh bạ mới" : "Chỉnh sửa danh bạ"}
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.closeButton}>Đóng</Text>
            </TouchableOpacity>
          </View>
          <TextInput
            value={form.name}
            onChangeText={(text) => setForm({ ...form, name: text })}
            placeholder="Tên"
            style={styles.input}
          />
          <TextInput
            value={form.phone}
            onChangeText={(text) => setForm({ ...form, phone: text })}
            placeholder="Số điện thoại"
            keyboardType="phone-pad"
            style={styles.input}
          />
          <TextInput
            value={form.email}
            onChangeText={(text) => setForm({ ...form, email: text })}
            placeholder="Email"
            keyboardType="email-address"
            style={styles.input}
          />
          <TouchableOpacity onPress={onSubmit}>
            <Text style={styles.saveButton}>Lưu</Text>
          </TouchableOpacity>
          {form.id && (
            <TouchableOpacity onPress={() => setConfirmVisible(true)}>
              <Text style={styles.deleteButton}>Xóa liên hệ</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ConfirmModal
        visible={confirmVisible}
        title="Xóa liên hệ"
        message="Bạn có chắc chắn muốn xóa liên hệ này không?"
        onClose={() => setConfirmVisible(false)}
        onConfirm={() => {
          onDelete(form.id!);
          setConfirmVisible(false);
        }}
      />
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    width: "90%",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 8,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginVertical: 6,
    backgroundColor: "#fafafa",
  },
  saveButton: {
    backgroundColor: "#2196F3",
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 8,
    textAlign: "center",
    color: "#fff",
  },
  closeButton: {
    backgroundColor: "#2196F3",
    color: "#fff",
    padding: 8,
  },
  deleteButton: {
    backgroundColor: "#ff3d32",
    padding: 10,
    borderRadius: 6,
    textAlign: "center",
    marginTop: 8,
    color: "#fff",
  },
});

import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import ManageContact from "./ManageContact";

export default function RootLayout() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ManageContact />
    </SafeAreaView>
  );
}

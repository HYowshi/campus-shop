import { Text, View } from "react-native";
export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 16,
      }}
    >
      <Text
        style={{
          color: "red",
          fontSize: 32,
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        Chào mừng đến CampusShop
      </Text>
      <Text style={{ marginTop: 12, fontSize: 16 }}>
        Ứng dụng mua sắm sinh viên
      </Text>
      <Text style={{ marginTop: 8 }}>Họ Tên: Tạ Duy Tâm</Text>
      <Text>MSSV: 2024060480</Text>
    </View>
  );
}

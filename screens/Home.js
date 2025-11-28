import React, { useCallback } from "react";
import { View, Text, Image, FlatList, StyleSheet } from "react-native";
import { articles } from "../constants/articles";

export default function Home() {
  const renderItem = useCallback(({ item }) => (
    <View style={styles.card}>
      <Image source={item.img} style={styles.img} />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.desc}>{item.desc}</Text>
    </View>
  ), []);

  return (
    <View style={styles.container}>
      <FlatList
        data={articles}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        initialNumToRender={2}
        windowSize={5}
        removeClippedSubviews={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111", padding: 10 },
  card: {
    backgroundColor: "#1a1a1a",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  img: { width: "100%", height: 180, borderRadius: 10 },
  title: { color: "#fff", fontSize: 18, marginTop: 10, fontWeight: "bold" },
  desc: { color: "#ccc", marginTop: 5 },
});

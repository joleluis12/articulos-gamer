import React, { useCallback, useRef, useEffect } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from "react-native";
import { articles } from "../../constants/articles";
import { Link } from "expo-router";

export default function Home() {
  const fade = useRef(new Animated.Value(0)).current;
  const move = useRef(new Animated.Value(20)).current;

  // ANIMACIÓN DE ENTRADA
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(move, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const renderItem = useCallback(({ item }) => {
    const scale = new Animated.Value(1);

    const pressIn = () => {
      Animated.spring(scale, {
        toValue: 0.96,
        useNativeDriver: true,
      }).start();
    };

    const pressOut = () => {
      Animated.spring(scale, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }).start();
    };

    return (
      <Link
        href={`/article/${item.id}`}
        asChild
      >
        <TouchableOpacity
          activeOpacity={0.9}
          onPressIn={pressIn}
          onPressOut={pressOut}
        >
          <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
            <Image source={item.img} style={styles.img} />
            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.desc}>{item.desc}</Text>
            </View>
          </Animated.View>
        </TouchableOpacity>
      </Link>
    );
  }, []);

  return (
    <Animated.View
      style={[
        styles.container,
        { opacity: fade, transform: [{ translateY: move }] },
      ]}
    >
      <Text style={styles.headerTitle}>🎮 GAMER ARTICLES</Text>
      <FlatList
        data={articles}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 50 }}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0c0c0c",
    padding: 15,
  },

  headerTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#EA00FF",
    textAlign: "center",
    marginBottom: 20,
    textShadowColor: "#FF0099",
    textShadowRadius: 12,
    marginTop: 32, 
  },

  card: {
    backgroundColor: "#161616",
    marginBottom: 18,
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#333",
    shadowColor: "#FF00FF",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  img: {
    width: "100%",
    height: 180,
  },

  info: {
    padding: 12,
  },

  title: {
    color: "#00eaff",
    fontSize: 18,
    fontWeight: "bold",
    textShadowColor: "#00ffff",
    textShadowRadius: 8,
  },

  desc: {
    color: "#bbb",
    marginTop: 4,
  },
});

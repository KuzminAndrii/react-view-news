import React, { useEffect, useState } from "react";
import { View, Image, Text, StyleSheet, Alert } from "react-native";
import axios from "axios";

import { Loading } from "../components/Loading";

export const FullPost = ({ route, navigation }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState({});
  const { id, title } = route.params;

  useEffect(() => {
    navigation.setOptions({
      title,
    });
    axios
      .get(`https://67e1ba2058cc6bf78526e627.mockapi.io/Items/${id}`)
      .then(({ data }) => {
        setData(data);
      })
      .catch((err) => {
        console.log(err);
        Alert.alert("Ошибка", "Не удалось получить статьи");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return (
      <View>
        <Loading />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: data.imageUrl }} style={styles.postImage} />
      <Text style={styles.postText}>{data.text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 56,
  },
  postImage: {
    borderRadius: 10,
    width: "100%",
    height: 250,
    marginBottom: 20,
  },
  postText: {
    fontSize: 18,
    lineHeight: 24,
  },
});

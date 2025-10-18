// src/screens/DetailScreen.tsx
import React, { useEffect, useState } from 'react';
import { SafeAreaView, Text, Image, ActivityIndicator, ScrollView, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

type Film = {
  id: string;
  title: string;
  director: string;
  release_date: string;
  image?: string;
  movie_banner?: string;
};

const API = 'https://ghibliapi.vercel.app/films';

export default function DetailScreen({ route }: Props) {
  const { id } = route.params;
  const [film, setFilm] = useState<Film | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/${id}`)
      .then((r) => r.json())
      .then((data) => setFilm(data))
      .catch((e) => console.warn('fetch error', e))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" />;

  if (!film) return (
    <SafeAreaView style={styles.center}><Text>No film data</Text></SafeAreaView>
  );

  const img = film.image ?? film.movie_banner ?? null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {img ? (
        <Image source={{ uri: img }} style={styles.image} resizeMode="cover" />
      ) : null}
      <Text style={styles.title}>{film.title}</Text>
      <Text style={styles.meta}>Director: {film.director}</Text>
      <Text style={styles.meta}>Release: {film.release_date}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: 'center' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  image: { width: '100%', height: 220, borderRadius: 8, marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 6, textAlign: 'center' },
  meta: { fontSize: 16, marginTop: 4 },
});

import React, { useState, useEffect } from 'react';
import { StyleSheet, View, FlatList, SafeAreaView, Text } from 'react-native';
import { ActivityIndicator, Button, Appbar, FAB } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MovieCard from '../components/MovieCard';

export default function MoviesScreen({ navigation }) {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  // Async function to fetch movies inside try/catch/finally
  const fetchMovies = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('https://reactnative.dev/movies.json');
      if (!response.ok) {
        throw new Error('Ops! Não foi possível carregar os filmes. Tente novamente mais tarde.');
      }
      const json = await response.json();
      setData(json.movies || []);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Ocorreu um erro ao conectar com o servidor.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const renderMovieItem = ({ item }) => (
    <MovieCard title={item.title} releaseYear={item.releaseYear} />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Appbar.Header style={styles.appbar}>
        <Appbar.BackAction color="#ffffff" onPress={() => navigation.goBack()} />
        <Appbar.Content title="Galeria de Filmes" titleStyle={styles.appbarTitle} />
        <Appbar.Action
          icon="refresh"
          color="#bb86fc"
          onPress={fetchMovies}
          disabled={isLoading}
        />
      </Appbar.Header>

      <View style={styles.container}>
        {isLoading ? (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#bb86fc" style={styles.spinner} />
            <Text style={styles.loadingText}>
              Carregando clássicos...
            </Text>
          </View>
        ) : error ? (
          <View style={styles.centerContainer}>
            <MaterialCommunityIcons name="alert-circle-outline" size={60} color="#ff6b6b" />
            <Text style={styles.errorText}>
              {error}
            </Text>
            <Button
              mode="contained"
              onPress={fetchMovies}
              style={styles.retryButton}
              labelStyle={styles.retryButtonLabel}
              icon="refresh"
            >
              Tentar Novamente
            </Button>
          </View>
        ) : (
          <FlatList
            data={data}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderMovieItem}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <View style={styles.listHeader}>
                <Text style={styles.resultsLabel}>
                  {data.length} Filmes Encontrados
                </Text>
              </View>
            }
            ListEmptyComponent={
              <View style={styles.centerContainer}>
                <MaterialCommunityIcons name="movie-roll" size={60} color="#555" />
                <Text style={styles.emptyText}>
                  Nenhum filme foi encontrado.
                </Text>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#121212',
  },
  appbar: {
    backgroundColor: '#1e1e1e',
    elevation: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#2c2c2c',
  },
  appbarTitle: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 20,
  },
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  spinner: {
    marginBottom: 16,
  },
  loadingText: {
    color: '#b0b0b0',
    fontWeight: '500',
    fontSize: 16,
  },
  errorText: {
    color: '#ff6b6b',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 24,
    lineHeight: 22,
  },
  retryButton: {
    backgroundColor: '#ff6b6b',
    borderRadius: 24,
    paddingHorizontal: 8,
  },
  retryButtonLabel: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  listContainer: {
    paddingBottom: 24,
  },
  listHeader: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  resultsLabel: {
    color: '#b0b0b0',
    textTransform: 'uppercase',
    fontSize: 12,
    letterSpacing: 1.5,
    fontWeight: 'bold',
  },
  emptyText: {
    color: '#888888',
    fontSize: 16,
    marginTop: 16,
    textAlign: 'center',
  },
});

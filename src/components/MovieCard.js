import React from 'react';
import { StyleSheet, View, Image, Text } from 'react-native';
import { Card, Badge, MD3DarkTheme } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

// Map specific movie titles to gorgeous cinematic Unsplash images and custom details (like genre/rating)
const MOVIE_METADATA = {
  'Star Wars': {
    image: 'https://images.unsplash.com/photo-1472457897821-70d3819a0e24?auto=format&fit=crop&w=600&q=80',
    genre: 'Sci-Fi / Space Opera',
    rating: '8.6',
    duration: '2h 1m',
  },
  'Back to the Future': {
    image: 'https://images.unsplash.com/photo-1508898578281-774ac4893c0c?auto=format&fit=crop&w=600&q=80',
    genre: 'Sci-Fi / Comedy',
    rating: '8.5',
    duration: '1h 56m',
  },
  'The Matrix': {
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
    genre: 'Sci-Fi / Action',
    rating: '8.7',
    duration: '2h 16m',
  },
  'Inception': {
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80',
    genre: 'Sci-Fi / Thriller',
    rating: '8.8',
    duration: '2h 28m',
  },
  'Interstellar': {
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
    genre: 'Sci-Fi / Drama',
    rating: '8.7',
    duration: '2h 49m',
  },
};

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80';

export default function MovieCard({ title, releaseYear }) {
  const metadata = MOVIE_METADATA[title] || {
    image: DEFAULT_IMAGE,
    genre: 'Cinema / Sci-Fi',
    rating: '8.0',
    duration: '2h 00m',
  };

  return (
    <Card style={styles.card} mode="elevated">
      <View style={{ position: 'relative' }}>
        <Card.Cover source={{ uri: metadata.image }} style={styles.cover} />
        {/* Rating Badge Overlay */}
        <View style={styles.ratingContainer}>
          <MaterialCommunityIcons name="star" size={16} color="#ffd700" />
          <Text style={styles.ratingText}>{metadata.rating}</Text>
        </View>
      </View>

      <Card.Content style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          <Badge style={styles.yearBadge}>{releaseYear}</Badge>
        </View>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <MaterialCommunityIcons name="movie-filter-outline" size={14} color="#bb86fc" />
            <Text style={styles.metaText}>
              {metadata.genre}
            </Text>
          </View>

          <View style={styles.metaItem}>
            <MaterialCommunityIcons name="clock-outline" size={14} color="#bb86fc" />
            <Text style={styles.metaText}>
              {metadata.duration}
            </Text>
          </View>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 10,
    marginHorizontal: 16,
    borderRadius: 16,
    backgroundColor: '#1e1e1e',
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  cover: {
    height: 180,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  ratingContainer: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  ratingText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  content: {
    paddingTop: 16,
    paddingBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 18,
    flex: 1,
    marginRight: 8,
  },
  yearBadge: {
    backgroundColor: '#bb86fc',
    color: '#121212',
    fontWeight: 'bold',
    paddingHorizontal: 8,
    fontSize: 11,
    height: 20,
    alignSelf: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: 4,
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    color: '#b0b0b0',
    marginLeft: 4,
    fontSize: 12,
  },
});

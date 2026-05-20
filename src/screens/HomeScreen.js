import React from 'react';
import { StyleSheet, View, ImageBackground, Dimensions, Text } from 'react-native';
import { Button, Surface } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80' }}
        style={styles.heroImage}
        imageStyle={styles.heroImageStyle}
      >
        <View style={styles.overlay} />
      </ImageBackground>

      <Surface style={styles.cardContainer} elevation={3}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name="popcorn" size={48} color="#bb86fc" />
        </View>

        <Text style={styles.title}>
          CineSafe
        </Text>
        <Text style={styles.subtitle}>
          Explore o universo do cinema na palma da sua mão. Descubra os seus clássicos favoritos e lançamentos memoráveis.
        </Text>

        <Button
          mode="contained"
          onPress={() => navigation.navigate('Details')}
          style={styles.button}
          labelStyle={styles.buttonLabel}
          icon={({ size, color }) => (
            <MaterialCommunityIcons name="arrow-right-circle" size={size} color={color} />
          )}
          contentStyle={styles.buttonContent}
        >
          Iniciar Exploração
        </Button>
      </Surface>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  heroImage: {
    flex: 1.2,
    width: '100%',
    justifyContent: 'flex-end',
  },
  heroImageStyle: {
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(18, 18, 18, 0.4)',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  cardContainer: {
    flex: 1,
    backgroundColor: '#1e1e1e',
    marginHorizontal: 24,
    marginTop: -50,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  iconContainer: {
    backgroundColor: 'rgba(187, 134, 252, 0.1)',
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 28,
    letterSpacing: 1.5,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  subtitle: {
    color: '#b0b0b0',
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 30,
    paddingHorizontal: 10,
  },
  button: {
    width: '100%',
    borderRadius: 30,
    backgroundColor: '#bb86fc',
    shadowColor: '#bb86fc',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  buttonContent: {
    flexDirection: 'row-reverse',
    height: 52,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#121212',
    letterSpacing: 0.5,
  },
});

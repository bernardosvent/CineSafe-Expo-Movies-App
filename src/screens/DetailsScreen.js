import React from 'react';
import { StyleSheet, View, ScrollView, Text } from 'react-native';
import { Button, Surface, Card, List } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function DetailsScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Surface style={styles.headerCard} elevation={2}>
        <View style={styles.iconWrapper}>
          <MaterialCommunityIcons name="information-outline" size={32} color="#03dac6" />
        </View>
        <Text style={styles.title}>
          Detalhes do App
        </Text>
        <Text style={styles.description}>
          Este é um aplicativo corporativo desenvolvido com React Native, Expo e React Navigation, demonstrando consumo dinâmico de APIs REST e componentes modernos baseados em Material Design 3.
        </Text>
      </Surface>

      <Text style={styles.sectionTitle}>
        Recursos Disponíveis
      </Text>

      <Card style={styles.featureCard} mode="outlined">
        <Card.Content>
          <List.Item
            title="Consumo de API Real"
            description="Integração nativa com fetch assíncrono utilizando try/catch/finally e tratamento de erros."
            titleStyle={styles.listTitle}
            descriptionStyle={styles.listDesc}
            left={props => <List.Icon {...props} icon="cloud-download-outline" color="#03dac6" />}
          />
          <List.Item
            title="UI/UX Premium"
            description="Sombras realistas, elementos interativos e uma paleta de cores elegantes otimizada para modo escuro."
            titleStyle={styles.listTitle}
            descriptionStyle={styles.listDesc}
            left={props => <List.Icon {...props} icon="palette-outline" color="#03dac6" />}
          />
          <List.Item
            title="Navegação em Pilha"
            description="Transições de tela nativas e suaves providas pelo Native Stack Navigator da comunidade Expo."
            titleStyle={styles.listTitle}
            descriptionStyle={styles.listDesc}
            left={props => <List.Icon {...props} icon="navigation" color="#03dac6" />}
          />
        </Card.Content>
      </Card>

      <View style={styles.buttonGroup}>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('Movies')}
          style={styles.primaryButton}
          labelStyle={styles.primaryButtonLabel}
          icon="movie-open-play"
          contentStyle={styles.buttonContent}
        >
          Listar Filmes
        </Button>

        <Button
          mode="outlined"
          onPress={() => navigation.goBack()}
          style={styles.secondaryButton}
          labelStyle={styles.secondaryButtonLabel}
          icon="arrow-left"
          contentStyle={styles.buttonContent}
        >
          Voltar para Home
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  contentContainer: {
    padding: 24,
    paddingBottom: 40,
  },
  headerCard: {
    backgroundColor: '#1e1e1e',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 28,
  },
  iconWrapper: {
    backgroundColor: 'rgba(3, 218, 198, 0.1)',
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 22,
    marginBottom: 12,
  },
  description: {
    color: '#b0b0b0',
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 22,
  },
  sectionTitle: {
    color: '#b0b0b0',
    fontWeight: 'bold',
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    marginLeft: 4,
  },
  featureCard: {
    backgroundColor: '#1e1e1e',
    borderColor: '#333',
    borderRadius: 16,
    marginBottom: 32,
  },
  listTitle: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  listDesc: {
    color: '#b0b0b0',
  },
  buttonGroup: {
    gap: 16,
  },
  primaryButton: {
    borderRadius: 30,
    backgroundColor: '#03dac6',
    shadowColor: '#03dac6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  primaryButtonLabel: {
    color: '#121212',
    fontWeight: 'bold',
    fontSize: 16,
  },
  secondaryButton: {
    borderRadius: 30,
    borderColor: '#555',
    borderWidth: 1.5,
  },
  secondaryButtonLabel: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  buttonContent: {
    height: 52,
  },
});

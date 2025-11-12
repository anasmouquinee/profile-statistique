import React from 'react';
import { View, Text, Image, TextInput, Button, ScrollView, StyleSheet, Alert } from 'react-native';
export default function ProfilStatique() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: 'data:image/jpeg;base64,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' }}
        style={styles.avatar}
      />
      <Text style={styles.title}>Profil utilisateur</Text>

      <Text style={styles.label}>Nom :</Text>
      <TextInput
        style={styles.input}
        placeholder="Nom non modifiable"
        editable={true}
        value="anas"
      />

      <Text style={styles.label}>Message :</Text>
      <Text style={styles.message}>Bonjour 👋</Text>

      <Button
        title="Afficher une alerte"
        onPress={() => {
          Alert.alert('Bonjour !', 'Vous avez appuyé sur le bouton 👋');
        }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
    borderRadius: 5,
    backgroundColor: '#eee',
  },
  message: {
    fontSize: 18,
    color: 'gray',
    marginBottom: 20,
  },
});

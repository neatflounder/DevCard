import {View, Text, StyleSheet, TouchableOpacity}  from 'react-native';
import React from 'react';
import { useRouter } from 'expo-router';

export default function home() {
    const router = useRouter(); // Ferramenta de navegação

    return (
        <View style={styles.container}>
            <Text style={styles.title}>DevCard!</Text>
            <Text style={styles.subtitle}>Seu cartão de visita digital de dev mobile</Text>

            <TouchableOpacity style={styles.botao} onPress={() => router.push('/cadastro')}>
                <Text style={styles.botaoText}>Criar meu cartão</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({ // Criar o style para a tela de boas-vindas
    container: {flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20},
    title: {fontSize: 24, fontWeight: 'bold', marginBottom: 10, textAlign: 'center'},
    subtitle: {fontSize: 16, color: '#666', marginBottom: 20, textAlign: 'center'},
    botao: {backgroundColor: '#007BFF', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 5},
    botaoText: {color: '#fff', fontSize: 16, fontWeight: 'bold'},
});
import { View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Background } from '@react-navigation/elements';

export default function Preview(){
    const dados = useLocalSearchParams<{ 
        nome: string, 
        cargo: string, 
        empresa: string, 
        anos: string, 
        tecnologia: string, 
        cor: string 
    }>();
    
    const router = useRouter();
 
    const anosNumero = Number(dados.anos);
    let nivel = 'Júnior';
    let corNivel = '#808080';

 
    if (anosNumero >= 2 && anosNumero < 5) {
        nivel = 'Pleno';
        corNivel = '#0000FF';
    } else if (anosNumero >= 5) {
        nivel = 'Sênior';
        corNivel = '#ffd700';
    }

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Seu DevCard</Text>

            <View style={[styles.cartao, { backgroundColor: dados.cor }]}>
                <Text style={styles.cartaoNome}>Nome: {dados.nome}</Text>
                <Text style={styles.cartaoCargo_Empresa_Tecnologia}>Cargo: {dados.cargo}</Text>
                <Text style={styles.cartaoCargo_Empresa_Tecnologia}>Empresa: {dados.empresa}</Text>
                <Text style={styles.cartaoCargo_Empresa_Tecnologia}>Tecnologia: {dados.tecnologia}</Text>

                <View style={[styles.badge, { backgroundColor: corNivel }]}>
                    <Text style={styles.nivelTexto}>{nivel}</Text>
                </View>
            </View>

            <TouchableOpacity style={styles.botaoVoltar} onPress={() => router.back()}>
                <Text style={styles.botaoTextBranco}>Editar dados</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.botaoFinalizar} onPress={() => router.push('/sucesso')}>
                <Text style={styles.botaoTextBranco}>Finalizar</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
    cartao: { width: '100%', padding: 30, borderRadius: 20, alignItems: 'center', justifyContent: 'center', elevation: 5, marginBottom: 20 },
    cartaoNome: { fontSize: 20, fontWeight: 'bold', marginBottom: 5, color: '#ffffff' },
    cartaoCargo_Empresa_Tecnologia: { fontSize: 16, color: '#ffffff' },
    badge: { paddingVertical: 5, paddingHorizontal: 10, borderRadius: 15, marginTop: 20 },
    nivelTexto: { color: '#fff', fontWeight: 'bold' },
    botaoVoltar: { backgroundColor: '#666', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 5, marginBottom: 10 },
    botaoFinalizar: { backgroundColor: '#007BFF', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 5 },
    botaoTextBranco: { color: '#fff', fontWeight: 'bold' },
});
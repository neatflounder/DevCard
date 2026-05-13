import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router'; 

export default function Cadastro() {
    const router = useRouter();

    const [nome, setNome] = useState('');
    const [cargo, setCargo] = useState('');
    const [empresa, setEmpresa] = useState('');
    const [anos, setAnos] = useState('');
    const [tecnologia, setTecnologia] = useState('');
    const [cor, setCor] = useState('');

    function avançar() { // Validação dos campos obrigatórios

        if (nome === '' || cargo === '' || empresa === '' || anos === '' || tecnologia === '' || cor === '') {
            alert('Por favor, preencha todos os campos antes de avançar.');
            return
        } else {

        router.push({ //Enviar os dados para a próxima tela
           pathname: '/preview',
           params: { 
            nome, 
            cargo, 
            empresa, 
            anos, 
            tecnologia, 
            cor: cor || '#007bff' || '#28a745' || '#7700ff' }
        });
    }
}

    return (
        <ScrollView style={styles.container}>
            
            <Text style={styles.tituloCentral}>Preencha os campos abaixo para criar seu DevCard</Text>
            
            <Text style={styles.subtitulo}>Nome Completo</Text>            
            <TextInput style={styles.input}
                placeholder="Digite seu nome completo"
                placeholderTextColor= "#999"
                value={nome}
                onChangeText={setNome} />
            <Text style={styles.subtitulo}>Cargo</Text>
            <TextInput style={styles.input}
                placeholder="Digite seu cargo atual"
                placeholderTextColor= "#999"
                value={cargo}
                onChangeText={setCargo} />
            <Text style={styles.subtitulo}>Empresa</Text>
            <TextInput style={styles.input}
                placeholder="Digite o nome da sua empresa"
                placeholderTextColor= "#999"
                value={empresa}
                onChangeText={setEmpresa} />
            <Text style={styles.subtitulo}>Anos de experiência</Text>
            <TextInput style={styles.input}
                placeholder="Digite quantos anos de experiência você tem"
                placeholderTextColor= "#999"
                value={anos}
                onChangeText={setAnos} />
            <Text style={styles.subtitulo}>Tecnologia</Text>
            <TextInput style={styles.input}
                placeholder="Digite a tecnologia que deseja cadastrar"
                placeholderTextColor= "#999"
                value={tecnologia}
                onChangeText={setTecnologia} />

            <Text style={styles.tituloCentral}>Selecione a cor do seu cartão</Text>

            <View style={styles.containercores}>   

                    <TouchableOpacity style={[styles.botao, { backgroundColor: '#007bff' }]} onPress={() => setCor('#007bff')} >
                        <Text style={styles.botaoText}>Azul</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.botao, { backgroundColor: '#28a745' }]} onPress={() => setCor('#28a745')}>
                        <Text style={styles.botaoText}>Verde</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.botao, { backgroundColor: '#7700ff' }]} onPress={() => setCor('#7700ff')}>
                        <Text style={styles.botaoText}>Roxo</Text>
                    </TouchableOpacity>
                    
            </View>

            <TouchableOpacity style={styles.botao} onPress={avançar}>
                <Text style={styles.botaoText}>Avançar</Text>
            </TouchableOpacity>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    containercores: { flexDirection: 'row', justifyContent: 'center', gap: 10, marginBottom: 20, marginTop: 10 },
    label: { fontWeight: 'bold', marginBottom: 5 },
    tituloCentral: { fontSize: 16, fontWeight: 'bold',  marginBottom: 5, alignContent: 'center', textAlign: 'center' },
    subtitulo: { fontSize: 14, color: '#000000', marginBottom: 10, marginTop: 5 },
    input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10 , marginBottom: 15 },
    botao: { backgroundColor: '#007bff', padding: 10, borderRadius: 5, alignItems: 'center' },
    botaoText: { color: '#fff', fontWeight: 'bold' }
});


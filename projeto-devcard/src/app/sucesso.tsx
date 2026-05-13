import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import { useRouter } from 'expo-router';    

export default function Sucesso() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Cartão criado com sucesso!</Text>

        <TouchableOpacity style={styles.botao} onPress={() => router.replace('/')}>
            <Text style={styles.Voltar}>Criar outro cartão</Text>
        </TouchableOpacity>
        
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
    botao: { backgroundColor: '#007BFF', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 5, marginTop: 20 },
    Voltar: { color: '#fff', fontWeight: 'bold' },
});
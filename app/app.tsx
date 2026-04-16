import React, {useState} from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';


export default function App() {
    const [contador, setContador] = useState(0);
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Meu contador</Text>
            <Text style={styles.text}>Valor Atual: {contador} </Text>

            <Pressable 
            onPress={() => setContador(contador + 1)}
            style={styles.botoes}>
                <Text>+</Text>
                
            </Pressable>
                
                
            <Pressable 
            onPress={() => setContador(contador - 1)}
            style={styles.botoes}>
                <Text>-</Text>
                
            </Pressable>    

            <Pressable 
            onPress={() => setContador(0)}
            style={styles.botoes}>
                <Text>Reset</Text>
                
            </Pressable>

        </View>
    );
}
const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
    },
    text:{
        color: '#000000',
        fontSize: 24,
        marginBottom: 20, 
    }, 
    botoes:{
        backgroundColor: '#00aeff',
        width: 40,
        height: 40, 
        fontSize: 24,
        textAlign: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 4,
        marginBottom: 10,
    },
});


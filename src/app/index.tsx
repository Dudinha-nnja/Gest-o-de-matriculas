

import React, { useState, useEffect } from 'react';
import { Image, Text, View, StyleSheet } from "react-native";

export default function Index() {
  const [cpf, setCpf] = useState('Carregando...'); // Texto inicial amigável
  const [email, setEmail] = useState('Carregando...');

  useEffect(() => {
    // ATENÇÃO: Se estiver no emulador Android, mude 127.0.0.1 para 10.0.2.2
    fetch('http://127.0.0.1:8000/estudantes/3/')
      .then(resposta => resposta.json()) 
      .then(dados => {
        setCpf(dados.cpf);
        setEmail(dados.email);
      })
      .catch(erro => {
        console.log("Ops, ocorreu um erro de conexão:", erro);
        setCpf("Erro ao carregar");
        setEmail("Erro ao carregar");
      });
  }, []);

  return (
    <View style={styles.container}>    
      <Image source={require('./long.png')}/>  
      
      <View style={styles.actions}> 
        {/* A forma correta de exibir variáveis no componente Text: */}
        <View style={styles.textContainer}>
          <Text style={styles.label}>CPF:</Text>
          <Text style={styles.text}>{cpf}</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.label}>E-mail:</Text>
          <Text style={styles.text}>{email}</Text>
        </View>
      </View> 
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: '#021123',
  },
  actions: {
    paddingVertical: 24,
    paddingHorizontal: 24,
    backgroundColor: '#14448080',
    width: '80%',
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#144480',
    gap: 20, // Diminuído um pouco para acomodar as labels
  },
  textContainer: {
    gap: 5,
  },
  label: {
    color: '#88a1c4',
    fontSize: 14,
    fontWeight: 'bold',
  },
  text: {
    height: 50,
    paddingHorizontal: 16,
    color: '#ffffff', 
    textAlignVertical: 'center', // Alinha o texto verticalmente no Android
    lineHeight: 50, // Alinha o texto verticalmente no iOS
  },
});
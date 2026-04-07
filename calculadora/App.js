import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

export default function App() {

  const [valor1, setValor1] = useState('');
  const [valor2, setValor2] = useState('');
  const [resultado, setResultado] = useState(0);

  function somar() {
    setResultado(Number(valor1) + Number(valor2));
  }

  function subtrair() {
    setResultado(Number(valor1) - Number(valor2));
  }

  function multiplicar() {
    setResultado(Number(valor1) * Number(valor2));
  }

  function dividir() {
    if (Number(valor2) === 0) {
      setResultado('Erro');
    } else {
      setResultado(Number(valor1) / Number(valor2));
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.caixa}>

        {/* Título */}
        <View style={styles.calc}>
          <Text style={styles.calculadora}>CALCULADORA</Text>
        </View>

        {/* Inputs */}
        <TextInput
          placeholder='valor 01'
          placeholderTextColor="red"
          style={styles.input}
          keyboardType="numeric"
          value={valor1}
          onChangeText={setValor1}
        />

        <TextInput
          placeholder='valor 02'
          placeholderTextColor="red"
          style={styles.input}
          keyboardType="numeric"
          value={valor2}
          onChangeText={setValor2}
        />

        {/* Botões */}
        <View style={styles.botoes}>
          <TouchableOpacity style={[styles.botao, { backgroundColor: 'green' }]} onPress={somar}>
            <Text style={styles.textoBotao}>SOMAR</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.botao, { backgroundColor: 'deeppink' }]} onPress={subtrair}>
            <Text style={styles.textoBotao}>SUBTRAIR</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.botao, { backgroundColor: 'red' }]} onPress={multiplicar}>
            <Text style={styles.textoBotao}>MULTIPLICAR</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.botao, { backgroundColor: 'blue' }]} onPress={dividir}>
            <Text style={styles.textoBotao}>DIVIDIR</Text>
          </TouchableOpacity>
        </View>

        {/* Resultado */}
        <View style={styles.resultado}>
          <Text style={styles.textoResultado}>{resultado}</Text>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
  },

  caixa: {
    borderWidth: 1,
    borderColor: '#000',
    padding: 20,
    width: 330,
    backgroundColor: '#fff',
  },

  calc: {
    backgroundColor: '#cde1f9',
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 10,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },

  calculadora: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  input: {
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 10,
    marginTop: 10,
    height: 50,
    paddingHorizontal: 10,
    color: 'red',
  },

  botoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  botao: {
    flex: 1,
    marginHorizontal: 2,
    height: 35,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 10,
  },

  resultado: {
    backgroundColor: '#000',
    marginTop: 20,
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textoResultado: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
});
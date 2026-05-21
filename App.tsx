import { useEffect, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

type Item = {
  id: string;
  nome: string;
  comprado: boolean;
};

export default function App() {
  const [item, setItem] = useState('');
  const [lista, setLista] = useState<Item[]>([]);

  // SALVAR LISTA
  async function salvarLista(lista: Item[]) {
    try {
      await AsyncStorage.setItem(
        'listaCompras',
        JSON.stringify(lista)
      );
    } catch (error) {
      console.log(error);
    }
  }

  // CARREGAR LISTA
  async function carregarLista() {
    try {
      const dados = await AsyncStorage.getItem('listaCompras');

      if (dados !== null) {
        setLista(JSON.parse(dados));
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    carregarLista();
  }, []);

  useEffect(() => {
    salvarLista(lista);
  }, [lista]);

  // ADICIONAR ITEM
  function adicionarItem() {
    if (item.trim() === '') return;

    const novoItem: Item = {
      id: Date.now().toString(),
      nome: item,
      comprado: false,
    };

    setLista([...lista, novoItem]);
    setItem('');
  }

  // MARCAR COMO COMPRADO
  function marcarComprado(id: string) {
    const novaLista = lista.map((item) =>
      item.id === id
        ? { ...item, comprado: !item.comprado }
        : item
    );

    setLista(novaLista);
  }

  // EXCLUIR ITEM
  function excluirItem(id: string) {
    const novaLista = lista.filter(
      (item) => item.id !== id
    );

    setLista(novaLista);
  }

  // LIMPAR LISTA
  function limparLista() {
    setLista([]);
  }

  const comprados = lista.filter(
    (item) => item.comprado
  ).length;

  const pendentes = lista.length - comprados;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        🛍️ Shopping List
      </Text>

      <Text style={styles.subtitulo}>
        Organize suas compras ✨
      </Text>

      {/* CONTADOR */}
      <View style={styles.contadorContainer}>
        <View style={styles.contadorCard}>
          <Text style={styles.contadorNumero}>
            {comprados}
          </Text>

          <Text style={styles.contadorTexto}>
            Comprados
          </Text>
        </View>

        <View style={styles.contadorCard}>
          <Text style={styles.contadorNumero}>
            {pendentes}
          </Text>

          <Text style={styles.contadorTexto}>
            Pendentes
          </Text>
        </View>
      </View>

      {/* INPUT */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite um item..."
          placeholderTextColor="#888"
          value={item}
          onChangeText={setItem}
        />

        <TouchableOpacity
          style={styles.botao}
          onPress={adicionarItem}
        >
          <Text style={styles.botaoTexto}>
            +
          </Text>
        </TouchableOpacity>
      </View>

      {/* LISTA */}
      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity
              style={{ flex: 1 }}
              onPress={() =>
                marcarComprado(item.id)
              }
            >
              <Text
                style={[
                  styles.item,
                  item.comprado &&
                    styles.itemComprado,
                ]}
              >
                {item.comprado ? '✅ ' : '🛒 '}
                {item.nome}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                excluirItem(item.id)
              }
            >
              <Text style={styles.excluir}>
                🗑️
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* BOTÃO LIMPAR */}
      {lista.length > 0 && (
        <TouchableOpacity
          style={styles.limparBotao}
          onPress={limparLista}
        >
          <Text style={styles.limparTexto}>
            Limpar Lista
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F0F',
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  titulo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#FF69B4',
    textAlign: 'center',
  },

  subtitulo: {
    color: '#999',
    textAlign: 'center',
    marginTop: 5,
    marginBottom: 25,
    fontSize: 15,
  },

  contadorContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },

  contadorCard: {
    backgroundColor: '#1B1B1B',
    width: '48%',
    padding: 18,
    borderRadius: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },

  contadorNumero: {
    color: '#FF69B4',
    fontSize: 28,
    fontWeight: 'bold',
  },

  contadorTexto: {
    color: '#CCC',
    marginTop: 5,
    fontSize: 14,
  },

  inputContainer: {
    flexDirection: 'row',
    marginBottom: 25,
  },

  input: {
    flex: 1,
    backgroundColor: '#1B1B1B',
    color: '#FFF',
    paddingVertical: 15,
    paddingHorizontal: 18,
    borderRadius: 18,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
  },

  botao: {
    width: 58,
    height: 58,
    backgroundColor: '#FF69B4',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },

  botaoTexto: {
    color: '#FFF',
    fontSize: 30,
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: '#1B1B1B',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderLeftWidth: 5,
    borderLeftColor: '#FF69B4',
  },

  item: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '500',
  },

  itemComprado: {
    color: '#777',
    textDecorationLine: 'line-through',
  },

  excluir: {
    fontSize: 22,
    marginLeft: 12,
  },

  limparBotao: {
    backgroundColor: '#B22222',
    padding: 16,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },

  limparTexto: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
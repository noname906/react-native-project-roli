import { useState, useMemo } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, ScrollView } from 'react-native';

import Bejegyzes from './components/Bejegyzes';
import TemaValtoGomb from './components/TemaValtoGomb';
import useBejegyzesek from './hooks/useBejegyzesek';
import { TemaContext, temak } from './context/TemaContext';

export default function App() {
  // 3. feladat: saját hook
  const { bejegyzesek, betolt, hozzaad, kedvencValtas } = useBejegyzesek();

  // 2. feladat: új bejegyzés mezői
  const [ujCim, setUjCim] = useState('');
  const [ujHely, setUjHely] = useState('');

  // 4. feladat: keresés és szűrés
  const [kereses, setKereses] = useState('');
  const [szuro, setSzuro] = useState('osszes'); // 'osszes' | 'kedvencek' | 'nemKedvencek'

  // 5. feladat: téma
  const [tema, setTema] = useState('vilagos');

  // Objektumot adunk a Provider value-jának, ezért useMemo-zzuk
  const temaErtek = useMemo(
    () => ({
      tema,
      temaValtas: () => setTema((t) => (t === 'vilagos' ? 'sotet' : 'vilagos')),
    }),
    [tema],
  );
  const szinek = temak[tema];

  // 2. feladat: renderelés közben számolva, nem külön állapotban
  const osszesDb = bejegyzesek.length;
  const kedvencDb = bejegyzesek.filter((b) => b.kedvenc).length;

  // 4. feladat: szűrt lista useMemo-val, minden függőséggel
  const szurtBejegyzesek = useMemo(() => {
    const kifejezes = kereses.trim().toLowerCase();

    return bejegyzesek.filter((b) => {
      const keresesOk = b.cim.toLowerCase().includes(kifejezes) || b.hely.toLowerCase().includes(kifejezes);

      const szuroOk =
        szuro === 'osszes' || (szuro === 'kedvencek' && b.kedvenc) || (szuro === 'nemKedvencek' && !b.kedvenc);

      return keresesOk && szuroOk;
    });
  }, [bejegyzesek, kereses, szuro]);

  const ujBejegyzesHozzaadasa = () => {
    if (!ujCim.trim() || !ujHely.trim()) return;
    hozzaad(ujCim.trim(), ujHely.trim());
    setUjCim('');
    setUjHely('');
  };

  const inputStilus = [
    styles.input,
    { color: szinek.szoveg, borderColor: szinek.keret, backgroundColor: szinek.kartya },
  ];

  return (
    <TemaContext.Provider value={temaErtek}>
      <View style={[styles.container, { backgroundColor: szinek.hatter }]}>
        <StatusBar style={tema === 'vilagos' ? 'dark' : 'light'} />

        <Text style={[styles.fejlec, { color: szinek.szoveg }]}>Útinapló</Text>
        <TemaValtoGomb />

        <Text style={[styles.statisztika, { color: szinek.szoveg }]}>
          Összesen: {osszesDb} bejegyzés, ebből kedvenc: {kedvencDb}
        </Text>

        {/* Új bejegyzés */}
        <TextInput
          style={inputStilus}
          placeholder="Új bejegyzés címe"
          placeholderTextColor={szinek.masodlagos}
          value={ujCim}
          onChangeText={setUjCim}
        />
        <TextInput
          style={inputStilus}
          placeholder="Helyszín"
          placeholderTextColor={szinek.masodlagos}
          value={ujHely}
          onChangeText={setUjHely}
        />
        <Button title="Hozzáadás" onPress={ujBejegyzesHozzaadasa} />

        {/* Keresés és szűrés */}
        <TextInput
          style={[inputStilus, { marginTop: 16 }]}
          placeholder="Keresés cím vagy helyszín alapján..."
          placeholderTextColor={szinek.masodlagos}
          value={kereses}
          onChangeText={setKereses}
        />
        <View style={styles.szurok}>
          <Button title="Összes" color={szuro === 'osszes' ? '#2e7d32' : '#888'} onPress={() => setSzuro('osszes')} />
          <Button
            title="Kedvencek"
            color={szuro === 'kedvencek' ? '#2e7d32' : '#888'}
            onPress={() => setSzuro('kedvencek')}
          />
          <Button
            title="Nem kedvencek"
            color={szuro === 'nemKedvencek' ? '#2e7d32' : '#888'}
            onPress={() => setSzuro('nemKedvencek')}
          />
        </View>

        <Text style={[styles.talalatok, { color: szinek.masodlagos }]}>
          Találatok: {szurtBejegyzesek.length} bejegyzés
        </Text>

        {/* Lista vagy betöltési üzenet */}
        {betolt ? (
          <Text style={[styles.uzenet, { color: szinek.szoveg }]}>Bejegyzések betöltése...</Text>
        ) : (
          <ScrollView style={styles.lista}>
            {szurtBejegyzesek.map((b) => (
              <Bejegyzes
                key={b.id}
                cim={b.cim}
                hely={b.hely}
                leiras={b.leiras}
                kedvenc={b.kedvenc}
                onKedvencValtas={() => kedvencValtas(b.id)}
              />
            ))}
          </ScrollView>
        )}
      </View>
    </TemaContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  fejlec: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  statisztika: {
    fontSize: 16,
    marginVertical: 10,
  },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    padding: 8,
    marginBottom: 8,
  },
  szurok: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  talalatok: {
    marginBottom: 8,
  },
  uzenet: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
  lista: {
    flex: 1,
  },
});

import { useState, useMemo } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  ScrollView,
} from 'react-native';

import Bejegyzes from './components/Bejegyzes';
import TemaValtoGomb from './components/TemaValtoGomb';
import useBejegyzesek from './hooks/useBejegyzesek';
import { TemaContext, temak } from './context/TemaContext';

export default function App() {
  const { bejegyzesek, betolt, hozzaad, kedvencValtas } = useBejegyzesek();

  const [ujCim, setUjCim] = useState('');
  const [ujHely, setUjHely] = useState('');

  // 3. feladat: megpróbálta-e már a felhasználó elküldeni az űrlapot
  const [probalt, setProbalt] = useState(false);

  const [kereses, setKereses] = useState('');
  const [szuro, setSzuro] = useState('osszes');

  const [tema, setTema] = useState('vilagos');

  const temaErtek = useMemo(
    () => ({
      tema,
      temaValtas: () => setTema(t => (t === 'vilagos' ? 'sotet' : 'vilagos')),
    }),
    [tema]
  );
  const szinek = temak[tema];

  const osszesDb = bejegyzesek.length;
  const kedvencDb = bejegyzesek.filter(b => b.kedvenc).length;

  // 3. feladat: a hibát renderelés közben számoljuk, nem külön állapotban
  const cimHiba = probalt && !ujCim.trim();
  const helyHiba = probalt && !ujHely.trim();

  const szurtBejegyzesek = useMemo(() => {
    const kifejezes = kereses.trim().toLowerCase();

    return bejegyzesek.filter(b => {
      const keresesOk =
        b.cim.toLowerCase().includes(kifejezes) ||
        b.hely.toLowerCase().includes(kifejezes);

      const szuroOk =
        szuro === 'osszes' ||
        (szuro === 'kedvencek' && b.kedvenc) ||
        (szuro === 'nemKedvencek' && !b.kedvenc);

      return keresesOk && szuroOk;
    });
  }, [bejegyzesek, kereses, szuro]);

  const ujBejegyzesHozzaadasa = () => {
    // Üres mezőnél nem adjuk hozzá, csak bekapcsoljuk a hibajelzést
    if (!ujCim.trim() || !ujHely.trim()) {
      setProbalt(true);
      return;
    }
    hozzaad(ujCim.trim(), ujHely.trim());
    setUjCim('');
    setUjHely('');
    setProbalt(false);
  };

  const inputStilus = [
    styles.input,
    { color: szinek.szoveg, borderColor: szinek.keret, backgroundColor: szinek.kartya },
  ];

  const dobozSzin = { backgroundColor: szinek.kartya, borderColor: szinek.keret };

  // A három szűrőgomb adatai, hogy ne kelljen háromszor ugyanazt leírni
  const szurok = [
    { kulcs: 'osszes', felirat: 'Összes' },
    { kulcs: 'kedvencek', felirat: 'Kedvencek' },
    { kulcs: 'nemKedvencek', felirat: 'Nem kedvencek' },
  ];

  return (
    <TemaContext.Provider value={temaErtek}>
      <View style={[styles.container, { backgroundColor: szinek.hatter }]}>
        <StatusBar style={tema === 'vilagos' ? 'dark' : 'light'} />

        <Text style={[styles.fejlec, { color: szinek.szoveg }]}>Útinapló</Text>
        <TemaValtoGomb />

        <View style={styles.statSor}>
          <View style={[styles.statDoboz, dobozSzin]}>
            <Text style={[styles.statSzam, { color: szinek.szoveg }]}>{osszesDb}</Text>
            <Text style={[styles.statFelirat, { color: szinek.masodlagos }]}>Összes</Text>
          </View>
          <View style={[styles.statDoboz, dobozSzin]}>
            <Text style={[styles.statSzam, { color: szinek.szoveg }]}>{kedvencDb}</Text>
            <Text style={[styles.statFelirat, { color: szinek.masodlagos }]}>Kedvenc</Text>
          </View>
        </View>

        {/* 3. feladat: keret, padding, lekerekítés, placeholder + feltételes piros keret */}
        <TextInput
          style={[inputStilus, cimHiba && styles.inputHiba]}
          placeholder="Új bejegyzés címe"
          placeholderTextColor={szinek.masodlagos}
          value={ujCim}
          onChangeText={setUjCim}
        />
        {cimHiba && <Text style={styles.hibaSzoveg}>A cím megadása kötelező.</Text>}

        <TextInput
          style={[inputStilus, helyHiba && styles.inputHiba]}
          placeholder="Helyszín"
          placeholderTextColor={szinek.masodlagos}
          value={ujHely}
          onChangeText={setUjHely}
        />
        {helyHiba && <Text style={styles.hibaSzoveg}>A helyszín megadása kötelező.</Text>}

        <Pressable
          onPress={ujBejegyzesHozzaadasa}
          style={({ pressed }) => [styles.gomb, pressed && styles.lenyomva]}
        >
          <Text style={styles.gombSzoveg}>Hozzáadás</Text>
        </Pressable>

        {/* Keresősor: a Pressable már közvetlenül kaphat szélességet */}
        <View style={styles.keresoSor}>
          <TextInput
            style={[inputStilus, styles.keresoInput]}
            placeholder="Keresés cím vagy helyszín alapján..."
            placeholderTextColor={szinek.masodlagos}
            value={kereses}
            onChangeText={setKereses}
          />
          <Pressable
            onPress={() => setKereses('')}
            style={({ pressed }) => [
              styles.gomb,
              styles.keresoGomb,
              pressed && styles.lenyomva,
            ]}
          >
            <Text style={styles.gombSzoveg}>Törlés</Text>
          </Pressable>
        </View>

        <View style={styles.szurok}>
          {szurok.map(sz => (
            <Pressable
              key={sz.kulcs}
              onPress={() => setSzuro(sz.kulcs)}
              style={({ pressed }) => [
                styles.gomb,
                styles.szuroGomb,
                szuro === sz.kulcs ? styles.szuroAktiv : styles.szuroInaktiv,
                pressed && styles.lenyomva,
              ]}
            >
              <Text style={styles.gombSzoveg}>{sz.felirat}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={[styles.talalatok, { color: szinek.masodlagos }]}>
          Találatok: {szurtBejegyzesek.length} bejegyzés
        </Text>

        {betolt ? (
          <Text style={[styles.uzenet, { color: szinek.szoveg }]}>
            Bejegyzések betöltése...
          </Text>
        ) : (
          <ScrollView style={styles.lista}>
            {szurtBejegyzesek.map(b => (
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
  statSor: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 10,
  },
  statDoboz: {
    flex: 1,
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
  },
  statSzam: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  statFelirat: {
    fontSize: 13,
  },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    marginBottom: 8,
  },
  inputHiba: {
    borderColor: '#d32f2f', // piros keret, felülírja a téma keretszínét
    borderWidth: 2,
  },
  hibaSzoveg: {
    color: '#d32f2f',
    fontSize: 12,
    marginTop: -4,
    marginBottom: 8,
  },
  gomb: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 6,
    backgroundColor: '#1e88e5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gombSzoveg: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  lenyomva: {
    opacity: 0.6, // lenyomva halványabb
  },
  keresoSor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
  },
  keresoInput: {
    flex: 1,
    marginBottom: 0,
  },
  keresoGomb: {
    width: 90,
  },
  szurok: {
    flexDirection: 'row',
    gap: 8,
    marginVertical: 8,
  },
  szuroGomb: {
    flex: 1,
    paddingHorizontal: 6,
  },
  szuroAktiv: {
    backgroundColor: '#2e7d32',
  },
  szuroInaktiv: {
    backgroundColor: '#888888',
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

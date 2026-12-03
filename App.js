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
    if (!ujCim.trim() || !ujHely.trim()) return;
    hozzaad(ujCim.trim(), ujHely.trim());
    setUjCim('');
    setUjHely('');
  };

  const inputStilus = [
    styles.input,
    { color: szinek.szoveg, borderColor: szinek.keret, backgroundColor: szinek.kartya },
  ];

  // A statisztika dobozainak témafüggő színei
  const dobozSzin = { backgroundColor: szinek.kartya, borderColor: szinek.keret };

  return (
    <TemaContext.Provider value={temaErtek}>
      {/* 2. feladat: a gyökérnézet flex: 1 (styles.container) */}
      <View style={[styles.container, { backgroundColor: szinek.hatter }]}>
        <StatusBar style={tema === 'vilagos' ? 'dark' : 'light'} />

        <Text style={[styles.fejlec, { color: szinek.szoveg }]}>Útinapló</Text>
        <TemaValtoGomb />

        {/* 2. feladat: két egyenlő szélességű statisztika-doboz egymás mellett */}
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
        <Pressable title="Hozzáadás" onPress={ujBejegyzesHozzaadasa} />

        {/* 2. feladat: keresősor – a TextInput kitölti a helyet, a gomb fix széles */}
        <View style={styles.keresoSor}>
          <TextInput
            style={[inputStilus, styles.keresoInput]}
            placeholder="Keresés cím vagy helyszín alapján..."
            placeholderTextColor={szinek.masodlagos}
            value={kereses}
            onChangeText={setKereses}
          />
          <View style={styles.keresoGomb}>
            <Pressable title="Törlés" onPress={() => setKereses('')} />
          </View>
        </View>

        <View style={styles.szurok}>
          <Pressable
            title="Összes"
            color={szuro === 'osszes' ? '#2e7d32' : '#888'}
            onPress={() => setSzuro('osszes')}
          />
          <Pressable
            title="Kedvencek"
            color={szuro === 'kedvencek' ? '#2e7d32' : '#888'}
            onPress={() => setSzuro('kedvencek')}
          />
          <Pressable
            title="Nem kedvencek"
            color={szuro === 'nemKedvencek' ? '#2e7d32' : '#888'}
            onPress={() => setSzuro('nemKedvencek')}
          />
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
    flex: 1, // a két doboz egyenlő szélességű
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
    padding: 8,
    marginBottom: 8,
  },
  keresoSor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
  },
  keresoInput: {
    flex: 1, // kitölti a maradék helyet
    marginBottom: 0,
  },
  keresoGomb: {
    width: 90, // rögzített szélesség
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

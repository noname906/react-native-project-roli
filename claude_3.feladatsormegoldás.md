# Útinapló – megoldás (1–5. feladat)

A kód az 5. feladat utáni végállapotot mutatja, mert a feladatok egymásra épülnek. A kiinduló projekt `App.js` fájlját le kell cserélni, a többi fájl új.

```text
projekt/
├── App.js                      (lecserélve)
├── components/
│   ├── Bejegyzes.js            (1., 2., 5. feladat)
│   └── TemaValtoGomb.js        (5. feladat)
├── hooks/
│   └── useBejegyzesek.js       (3. feladat)
└── context/
    └── TemaContext.js          (5. feladat)
```

---

## `context/TemaContext.js`

```js
import { createContext } from 'react';

// A két téma színei
export const temak = {
  vilagos: {
    hatter: '#f2f2f2',
    kartya: '#ffffff',
    szoveg: '#222222',
    masodlagos: '#555555',
    keret: '#cccccc',
  },
  sotet: {
    hatter: '#121212',
    kartya: '#1e1e1e',
    szoveg: '#eeeeee',
    masodlagos: '#aaaaaa',
    keret: '#444444',
  },
};

// Alapértelmezett érték: Provider nélkül ez érvényes
export const TemaContext = createContext({
  tema: 'vilagos',
  temaValtas: () => {},
});
```

---

## `hooks/useBejegyzesek.js`

```js
import { useState, useEffect } from 'react';

const MINTA_BEJEGYZESEK = [
  {
    id: '1',
    cim: 'Hétvége a Balatonnál',
    hely: 'Tihany',
    leiras: 'Levendulamezők és csodás kilátás a tóra.',
    kedvenc: true,
  },
  {
    id: '2',
    cim: 'Városnézés',
    hely: 'Budapest',
    kedvenc: false,
  },
  {
    id: '3',
    cim: 'Túra a hegyekben',
    hely: 'Mátra',
    leiras: 'Felmásztunk a Kékestetőre.',
    kedvenc: false,
  },
];

export default function useBejegyzesek() {
  const [bejegyzesek, setBejegyzesek] = useState([]);
  const [betolt, setBetolt] = useState(true);

  // Kezdeti adatok betöltése (szimulált késleltetéssel, mintha egy API-ból jönne)
  useEffect(() => {
    const id = setTimeout(() => {
      setBejegyzesek(MINTA_BEJEGYZESEK);
      setBetolt(false);
    }, 1000);

    // takarítás: ha a komponens eltűnik betöltés előtt
    return () => clearTimeout(id);
  }, []);

  // Új bejegyzés a lista végére – a régi tömböt nem módosítjuk
  const hozzaad = (cim, hely, leiras) => {
    const ujBejegyzes = {
      id: Date.now().toString(),
      cim,
      hely,
      leiras,
      kedvenc: false,
    };
    setBejegyzesek(b => [...b, ujBejegyzes]);
  };

  // Kedvenc megjelölése / eltávolítása (átváltás)
  const kedvencValtas = id => {
    setBejegyzesek(b =>
      b.map(bejegyzes =>
        bejegyzes.id === id
          ? { ...bejegyzes, kedvenc: !bejegyzes.kedvenc }
          : bejegyzes
      )
    );
  };

  return { bejegyzesek, betolt, hozzaad, kedvencValtas };
}
```

---

## `components/Bejegyzes.js`

```js
import { useContext } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { TemaContext, temak } from '../context/TemaContext';

export default function Bejegyzes({ cim, hely, leiras, kedvenc, onKedvencValtas }) {
  // A témát a Contextből olvassuk, nem propként kapjuk
  const { tema } = useContext(TemaContext);
  const szinek = temak[tema];

  return (
    <View
      style={[
        styles.kartya,
        { backgroundColor: szinek.kartya, borderColor: szinek.keret },
      ]}
    >
      <Text style={[styles.cim, { color: szinek.szoveg }]}>
        {kedvenc ? '★ ' : ''}{cim}
      </Text>
      <Text style={[styles.hely, { color: szinek.masodlagos }]}>📍 {hely}</Text>

      {/* A leírás csak akkor jelenik meg, ha meg van adva */}
      {leiras ? (
        <Text style={[styles.leiras, { color: szinek.szoveg }]}>{leiras}</Text>
      ) : null}

      <Button
        title={kedvenc ? 'Eltávolítás a kedvencekből' : 'Kedvencnek jelöl'}
        onPress={onKedvencValtas}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kartya: {
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderRadius: 8,
  },
  cim: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  hely: {
    fontSize: 14,
    marginTop: 2,
  },
  leiras: {
    fontSize: 14,
    marginTop: 6,
    marginBottom: 6,
  },
});
```

---

## `components/TemaValtoGomb.js`

```js
import { useContext } from 'react';
import { Button } from 'react-native';
import { TemaContext } from '../context/TemaContext';

export default function TemaValtoGomb() {
  const { tema, temaValtas } = useContext(TemaContext);

  return (
    <Button
      title={tema === 'vilagos' ? '🌙 Sötét téma' : '☀️ Világos téma'}
      onPress={temaValtas}
    />
  );
}
```

---

## `App.js`

```js
import { useState, useMemo } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  ScrollView,
} from 'react-native';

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
      temaValtas: () => setTema(t => (t === 'vilagos' ? 'sotet' : 'vilagos')),
    }),
    [tema]
  );
  const szinek = temak[tema];

  // 2. feladat: renderelés közben számolva, nem külön állapotban
  const osszesDb = bejegyzesek.length;
  const kedvencDb = bejegyzesek.filter(b => b.kedvenc).length;

  // 4. feladat: szűrt lista useMemo-val, minden függőséggel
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
          <Button
            title="Összes"
            color={szuro === 'osszes' ? '#2e7d32' : '#888'}
            onPress={() => setSzuro('osszes')}
          />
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
```

---

## Hol teljesül az egyes feladatok követelménye

1. **Bejegyzes komponens:**
   - A props-ot destrukturálással olvassa ki (`{ cim, hely, leiras, ... }`).
   - A `leiras` csak akkor jelenik meg, ha meg van adva.
   - Az `App` a listát `map`-pel jeleníti meg, egyedi `key={b.id}` kulccsal.

2. **Állapot és új bejegyzés:**
   - Az új bejegyzés a beállító függvényes formájával kerül a lista végére: `setBejegyzesek(b => [...b, ujBejegyzes])`.
   - A kedvencet a `map` + spread minta váltja át, így a régi tömb nem módosul.
   - Az összes és a kedvenc bejegyzések száma renderelés közben számolódik, nem külön állapotban.

3. **useBejegyzesek hook:**
   - A listát `useState` tárolja, a mintalistát `useEffect` tölti be (`[]` függőséggel és takarítófüggvénnyel).
   - A hook visszaadja a listát, a `betolt` állapotot, a `hozzaad` és a `kedvencValtas` függvényt.
   - Betöltés közben üzenet jelenik meg.

4. **Keresés és szűrés:**
   - A keresés nem kis- és nagybetűérzékeny (`toLowerCase`).
   - Három szűrő van, és a keresés a szűréssel együtt is működik.
   - A szűrt listát `useMemo` számolja `[bejegyzesek, kereses, szuro]` függőségekkel. Nincs külön `useState`-ben, és az eredeti tömb nem módosul.
   - A találatok száma megjelenik.

5. **Téma Contexttel:**
   - A Context a `createContext` segítségével készül a `context/TemaContext.js` fájlban.
   - A téma az `App`-ban `useState`-ben van.
   - A Provider az egész felületet körülveszi, a `value` objektum `useMemo`-zva van.
   - A `TemaValtoGomb` és a `Bejegyzes` `useContext`-tel olvassa a témát, nincs `tema` prop.
   - A témaváltás minden bejegyzés hátterét és szövegszínét megváltoztatja.

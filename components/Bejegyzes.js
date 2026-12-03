import { useContext } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { TemaContext, temak } from '../context/TemaContext';

export default function Bejegyzes({ cim, hely, leiras, kedvenc, onKedvencValtas }) {
  const { tema } = useContext(TemaContext);
  const szinek = temak[tema];

  return (
    // 1. feladat: stílus-tömb, kedvencnél kiemelő stílus
    <View
      style={[
        styles.kartya,
        { backgroundColor: szinek.kartya, borderColor: szinek.keret },
        kedvenc && styles.kedvenc,
      ]}
    >
      {/* 2. feladat: cím és kedvenc-gomb egy sorban */}
      <View style={styles.fejlecSor}>
        <Text style={[styles.cim, { color: szinek.szoveg }]}>{cim}</Text>
        <Pressable
          title={kedvenc ? '★ Kedvenc' : '☆ Jelöl'}
          onPress={onKedvencValtas}
        >
          <Text>Kedvenc</Text>
        </Pressable>
      </View>

      {/* 1. feladat: beágyazott Text, örökli a külső stílust (szín, méret) */}
      <Text style={[styles.hely, { color: szinek.masodlagos }]}>
        Helyszín: <Text style={styles.helyNev}>{hely}</Text>
      </Text>

      {/* 1. feladat: legfeljebb két sor */}
      {leiras ? (
        <Text
          style={[styles.leiras, { color: szinek.szoveg }]}
          numberOfLines={2}
        >
          {leiras}
        </Text>
      ) : null}
    </View>
  );
}

// 1. feladat: a stílusok a fájl végén, StyleSheet.create-tel
const styles = StyleSheet.create({
  kartya: {
    padding: 12,
    marginBottom: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  kedvenc: {
    borderLeftWidth: 6,
    borderLeftColor: '#f5c518', // sárga bal oldali keret
  },
  fejlecSor: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cim: {
    flex: 1, // a hosszú cím nem tolja ki a gombot
    fontSize: 20,
    fontWeight: 'bold',
    marginRight: 8,
  },
  hely: {
    fontSize: 14,
    marginTop: 4,
  },
  helyNev: {
    fontWeight: '600', // a színt és a méretet a külső Text-től örökli
  },
  leiras: {
    fontSize: 14,
    marginTop: 6,
  },
});

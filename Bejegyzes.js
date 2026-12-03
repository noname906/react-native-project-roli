import { useState } from 'react';
import { Text, View, Pressable, StyleSheet } from 'react-native';

export default function Bejegyzes({ id, cim, hely, leiras, kedvelt, kedvenc, kedveles }) {
  const [feketeHatter, setFeketeHatter] = useState(false);

  return (
    <View
      style={[
        styles.kartya,
        kedvenc && styles.kedvenc,
        feketeHatter && styles.fekete,
      ]}
    >
      <Text style={[styles.cim, feketeHatter && styles.vilagosSzoveg]}>{cim}</Text>

      <Text style={[styles.hely, feketeHatter && styles.vilagosSzoveg]}>
        Helyszín: <Text style={styles.helyNev}>{hely}</Text>
      </Text>

      <Text
        style={[styles.leiras, feketeHatter && styles.vilagosSzoveg]}
        numberOfLines={2}
      >
        {leiras}
      </Text>

      <Pressable
        onPress={() => {
          kedveles(id);
          setFeketeHatter(!feketeHatter);
        }}
        style={({ pressed }) => [styles.gomb, pressed && styles.gombNyomva]}
      >
        <Text style={styles.gombSzoveg}>
          {kedvelt ? '♥ Kedvelt' : '♡ Nincs kedvelve'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  kartya: {
    backgroundColor: '#f2f2f2',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    margin: 10,
    width: '100%',
  },
  kedvenc: {
    borderLeftWidth: 6,
    borderLeftColor: '#f5c518',
    backgroundColor: '#fffbea',
  },
  fekete: {
    backgroundColor: '#000',
    borderColor: '#000',
  },
  cim: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  hely: {
    fontSize: 14,
    color: '#777',
    marginTop: 2,
  },
  helyNev: {
    fontWeight: '600', // a színt és a méretet a külső Text-ből örökli
  },
  leiras: {
    fontSize: 14,
    color: '#333',
    marginTop: 8,
  },
  vilagosSzoveg: {
    color: '#fff',
  },
  gomb: {
    backgroundColor: '#3f21bb',
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  gombNyomva: {
    backgroundColor: '#2a1580',
  },
  gombSzoveg: {
    color: '#fff',
  },
});

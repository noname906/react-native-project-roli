<<<<<<< HEAD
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
=======
import {Button, StyleSheet, Text, View, Pressable} from 'react-native';

export default function Bejegyzes({ id, cim, hely, kedvelt, kedveles }) {
  return (
    <View style={styles.kartya}>
      <Text style={styles.cim}>{cim}</Text>
      <Text style={styles.hely}>{hely}</Text>
      <Pressable style={styles.hatter}
        onPress={() => kedveles(id)}
        //title={kedvelt ? 'kedvelt' : 'nincs kedvelve'}
        ><Text></Text></ Pressable>
>>>>>>> refs/remotes/origin/main
    </View>
  );
}

const styles = StyleSheet.create({
  kartya: {
    backgroundColor: '#f2f2f2',
    borderRadius: 20,
    padding: 12,
    marginBottom: 10,
    width: '100%',
  },
<<<<<<< HEAD
  kedvenc: {
    borderLeftWidth: 6,
    borderLeftColor: '#f5c518',
    backgroundColor: '#fffbea',
  },
  fekete: {
    backgroundColor: '#000',
    borderColor: '#000',
  },
=======
>>>>>>> refs/remotes/origin/main
  cim: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  hely: {
    fontSize: 14,
    color: '#555',
    marginTop: 2,
  },
  kedvelt: {
    width: 20,
  },
<<<<<<< HEAD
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
=======
  hatter: {
    backgroundColor: '#3f21bb',
    borderColor: '#e61b1b'
  }
>>>>>>> refs/remotes/origin/main
});

import { useContext } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { TemaContext, temak } from '../context/TemaContext';

export default function Bejegyzes({ cim, hely, leiras, kedvenc, onKedvencValtas }) {
  const { tema } = useContext(TemaContext);
  const szinek = temak[tema];

  return (
    <View
      style={[
        styles.kartya,
        { backgroundColor: szinek.kartya, borderColor: szinek.keret },
        kedvenc && styles.kedvenc,
      ]}
    >
      <View style={styles.fejlecSor}>
        <Text style={[styles.cim, { color: szinek.szoveg }]}>{cim}</Text>

        {/* 3. feladat: Pressable, a style függvény a pressed állapot alapján ad vissza tömböt */}
        <Pressable
          onPress={onKedvencValtas}
          style={({ pressed }) => [
            styles.gomb,
            kedvenc && styles.gombKedvenc,
            pressed && styles.lenyomva,
          ]}
        >
          <Text style={styles.gombSzoveg}>
            {kedvenc ? '★ Kedvenc' : '☆ Jelöl'}
          </Text>
        </Pressable>
      </View>

      <Text style={[styles.hely, { color: szinek.masodlagos }]}>
        Helyszín: <Text style={styles.helyNev}>{hely}</Text>
      </Text>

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

const styles = StyleSheet.create({
  kartya: {
    padding: 12,
    marginBottom: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  kedvenc: {
    borderLeftWidth: 6,
    borderLeftColor: '#f5c518',
  },
  fejlecSor: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cim: {
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    marginRight: 8,
  },
  hely: {
    fontSize: 14,
    marginTop: 4,
  },
  helyNev: {
    fontWeight: '600',
  },
  leiras: {
    fontSize: 14,
    marginTop: 6,
  },
  gomb: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    backgroundColor: '#1e88e5',
  },
  gombKedvenc: {
    backgroundColor: '#f5a623',
  },
  gombSzoveg: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  lenyomva: {
    opacity: 0.6,
  },
});

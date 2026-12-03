import { useContext } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { TemaContext, temak } from '../context/TemaContext';

export default function Bejegyzes({ cim, hely, leiras, kedvenc, onKedvencValtas }) {
  // A témát a Contextből olvassuk, nem propként kapjuk
  const { tema } = useContext(TemaContext);
  const szinek = temak[tema];

  return (
    <View style={[styles.kartya, { backgroundColor: szinek.kartya, borderColor: szinek.keret }]}>
      <Text style={[styles.cim, { color: szinek.szoveg }]}>
        {kedvenc ? '★ ' : ''}
        {cim}
      </Text>
      <Text style={[styles.hely, { color: szinek.masodlagos }]}>📍 {hely}</Text>

      {/* A leírás csak akkor jelenik meg, ha meg van adva */}
      {leiras ? <Text style={[styles.leiras, { color: szinek.szoveg }]}>{leiras}</Text> : null}

      <Button title={kedvenc ? 'Eltávolítás a kedvencekből' : 'Kedvencnek jelöl'} onPress={onKedvencValtas} />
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

import { StyleSheet, Text, View, Pressable } from 'react-native';

export default function Bejegyzes({ id, cim, hely, leiras, kedvelt, kedveles }) {
  return (
    <View style={[styles.kartya, kedvelt && styles.kedvelt]}>
      <Text style={styles.cim}>{cim}</Text>
      <Text style={styles.hely}>
        Helyszín: <Text>{hely}</Text>
      </Text>
      <Text numberOfLines={2} style={styles.leiras}>
        {leiras}
      </Text>
      <Pressable
        style={({ pressed }) => [
          styles.gomb,
          pressed && { opacity: 0.6 },
        ]}
        onPress={() => kedveles(id)}
      >
        <Text style={styles.gombSzoveg}>
          {kedvelt ? 'Kedvelt' : 'Nincs kedvelve'}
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
    borderColor: '#d0d0d0',
    padding: 12,
    margin: 10,
  },
  kedvelt: {
    borderLeftWidth: 5,
    borderLeftColor: '#FFC000',
  },
  cim: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  hely: {
    fontSize: 14,
    color: '#555',
    marginTop: 2,
    marginBottom: 6,
  },
  leiras: {
    fontSize: 15,
    color: '#222',
    marginBottom: 10,
  },
  gomb: {
    backgroundColor: '#3f21bb',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  gombSzoveg: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

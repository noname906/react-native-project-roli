import { useContext } from 'react';
import { Button } from 'react-native';
import { TemaContext } from '../context/TemaContext';

export default function TemaValtoGomb() {
  const { tema, temaValtas } = useContext(TemaContext);

  return <Button title={tema === 'vilagos' ? '🌙 Sötét téma' : '☀️ Világos téma'} onPress={temaValtas} />;
}

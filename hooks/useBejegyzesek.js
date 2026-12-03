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
    setBejegyzesek((b) => [...b, ujBejegyzes]);
  };

  // Kedvenc megjelölése / eltávolítása (átváltás)
  const kedvencValtas = (id) => {
    setBejegyzesek((b) =>
      b.map((bejegyzes) => (bejegyzes.id === id ? { ...bejegyzes, kedvenc: !bejegyzes.kedvenc } : bejegyzes)),
    );
  };

  return { bejegyzesek, betolt, hozzaad, kedvencValtas };
}

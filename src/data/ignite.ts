export const technologies = [
  { kicker: 'Visage · zones délicates', img: '/images/facetite.png', title: 'FaceTite & AccuTite', text: 'Radiofréquence assistée sous-cutanée (RFAL) pour rétracter les tissus du visage, du cou et des petites zones. Existe en version Turbo.' },
  { kicker: 'Corps · grandes zones', img: '/images/bodytite.png', title: 'BodyTite & BodyTite Turbo', text: 'RFAL pour les grandes zones du corps. La version Turbo apporte 50 % de puissance en plus et une canule rigide 40 % plus longue.' },
  { kicker: 'Visage & corps · sous-dermique', img: '/images/quantumrf.png', title: 'QuantumRF 10 & 25', text: 'Radiofréquence fractionnée délivrée en profondeur, sans endommager le derme. Procédure rapide, sans gel.' },
  { kicker: 'Peau · visage & petites zones', img: '/images/morpheus8.png', title: 'Morpheus8 Burst', text: 'Microneedling radiofréquence : plusieurs profondeurs en une seule impulsion, de 0,5 à 5 mm.' },
  { kicker: 'Corps · zones profondes', img: '/images/morpheus8-deep.png', title: 'Morpheus8 Burst Deep', text: 'Embout 40 aiguilles pour les zones larges : énergie déposée jusqu’à 7 mm de profondeur.' },
];
export const indications = [
  { name: 'IgniteRF', badge: 'Plateforme', text: 'Procédures nécessitant une contraction des tissus mous, une électrocoagulation ou une hémostase ; traitements de 0,5 à 60 mm de profondeur.' },
  { name: 'FaceTite · AccuTite · BodyTite', badge: 'RFAL', text: 'Procédures dermatologiques et de chirurgie générale nécessitant une coagulation ou une contraction des tissus mous, ou une hémostase.' },
  { name: 'QuantumRF 10 & 25', badge: 'RF fractionnée sous-cutanée', text: 'Procédures dermatologiques et de chirurgie générale nécessitant une contraction des tissus mous (autorisation FDA).' },
  { name: 'Morpheus8 Burst & Burst Deep', badge: 'RF fractionnée — microneedling', text: 'Procédures dermatologiques nécessitant une contraction des tissus mous ; coagulation et hémostase, pénétration jusqu’à 7 mm (indications FDA).' },
];
export const zones = [
  { zone: 'Visage', techs: 'FaceTite · Morpheus8' }, { zone: 'Cou', techs: 'FaceTite · AccuTite · Morpheus8' },
  { zone: 'Petites zones délicates', techs: 'AccuTite · QuantumRF 10' }, { zone: 'Bras', techs: 'BodyTite · QuantumRF' },
  { zone: 'Abdomen', techs: 'BodyTite · QuantumRF · Morpheus8 Deep' }, { zone: 'Dos', techs: 'QuantumRF · Morpheus8 Deep' },
  { zone: 'Cuisses', techs: 'BodyTite · QuantumRF' }, { zone: 'Qualité de peau', techs: 'Morpheus8 · texture, cicatrices d’acné' },
];
export const patientFit = [
  'Un relâchement trop modéré pour un lifting ou une abdominoplastie, mais une peau pas assez élastique pour une liposuccion seule.',
  'Vous pourriez être opéré(e), mais vous hésitez à cause de l’arrêt, des cicatrices ou de l’anesthésie générale.',
  'Vous avez déjà été opéré(e) et un relâchement réapparaît, sans souhaiter réopérer.',
];
export const expectations = [
  { title: 'Mini-invasif', text: 'De très petites incisions, sans les grandes cicatrices d’une chirurgie excisionnelle.' },
  { title: 'Récupération plus courte', text: 'Un temps d’arrêt généralement réduit par rapport à la chirurgie classique.' },
  { title: 'Sur mesure', text: 'Votre médecin choisit et combine les technologies selon votre peau et la zone à traiter.' },
];
export const doctorBenefits = [
  { title: 'Multi-modalités', text: 'RFAL, RF fractionnée profonde et microneedling RF sur une seule plateforme, combinables en une séance.' },
  { title: 'Sécurité contrôlée', text: 'Thermistances interne et externe ; l’énergie s’ajuste automatiquement pour maintenir un chauffage efficace et sûr.' },
  { title: 'Prise en main simple', text: 'Système programmable, grand écran LCD de traitement facile à naviguer.' },
  { title: 'Activité récurrente', text: 'Une large palette de procédures visage et corps pour développer votre activité.' },
];
export const handpieces = {
  head: ['Technologie', 'Zones', 'Canule / embout', 'Profondeur', 'Puissance'],
  rows: [
    ['AccuTite', 'Zones délicates', '6 cm · Ø 0,9 mm', 'jusqu’à 1 cm', '—'], ['FaceTite', 'Petites zones', '10 cm · Ø 1,3 mm', '1 – 2 cm', '—'],
    ['BodyTite', 'Grandes zones', '17 cm · Ø 2,2 mm', '2 – 6 cm', '—'], ['BodyTite Turbo', 'Grandes zones', 'Canule rigide 25 cm', '—', '60 W'],
    ['QuantumRF 10', 'Zones délicates', '10 cm · Ø 2,2 mm', 'Plexus sous-dermique', '35 W · impulsion ≤ 250 ms'],
    ['QuantumRF 25', 'Grandes zones', '25 cm · Ø 3,9 mm', 'Sous-dermique', '60 W · impulsion ≤ 250 ms'],
    ['Morpheus8 Burst', 'Visage, petites zones', '12 ou 24 aiguilles', '0,5 – 5 mm (+ profil thermique)', '—'],
    ['Morpheus8 Burst Deep', 'Corps, zones larges', '40 aiguilles', '2 – 7 mm (+ 1 mm)', '—'],
  ],
};
export const publications = [
  { journal: 'Aesthetic Surgery Journal', title: 'An Anatomical Approach to Radiofrequency-Assisted Facial Rejuvenation: Beyond the Treatment Gap', authors: 'Stein, Vranis, Aston · FaceTite, AccuTite + Morpheus8' },
  { journal: 'Aesthetic Surgery Journal', title: 'Body Contouring Finesse: Dynamic Definition Liposculpture and Bipolar Radiofrequency Microneedling', authors: 'Hoyos, Perez Pachon, Vranis · QuantumRF + Morpheus8' },
  { journal: 'Journal of Cosmetic Dermatology', title: 'Correction of Age-Related Changes in the Skin Using Radiofrequency Macroneedling Therapy', authors: 'Flegontova, Kreindel, Vranis, Mulholland · Morpheus8' },
  { journal: 'Aesthetic Surgery Journal', title: 'The Role of Fractional Radiofrequency in Long-Term Acne Remission and Reduction of Acne Scar Load', authors: 'Hamadani, Vranis · Morpheus8' },
];
export const beforeAfter = ['FaceTite — cou · Dr Nom, Casablanca', 'BodyTite — abdomen · Dr Nom, Marrakech', 'Morpheus8 — texture · Dr Nom, Casablanca'];

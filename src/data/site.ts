export const topLinks = [
  { label: 'Espace médecins', href: '/gammes/ignite-rf#demo' },
  { label: 'Événements', href: '/evenements' },
  { label: 'SAV', href: '/sav' },
  { label: 'Demander une démo', href: '/gammes/ignite-rf#demo' },
];
export const contact = { sav: '[+212 …]', email: 'info@medtco.com', phone: '[+212 Téléphone Maroc]', address: '[Adresse Maroc]', hours: 'Lun – Ven : 8h – 18h', hq: 'Lac 2, 1053 Tunis, Tunisie', facebook: 'https://www.facebook.com/MedtcoHealthcare', instagram: 'https://www.instagram.com/medtcohealthcare' };
export const mainNav = [
  { label: 'Trouver un médecin', href: '/villes/casablanca' },
  { label: 'Blog', href: '/blog' },
  { label: 'À propos', href: '/a-propos' },
  { label: 'Contact', href: '#contact' },
];
export const techMenu = [
  { label: 'IgniteRF', desc: 'Radiofréquence InMode : FaceTite, BodyTite, Morpheus8…', href: '/gammes/ignite-rf' },
  { label: 'Tables & fauteuils', desc: 'Tables de massage et d’examen Naggura Nuuna', href: '/gammes/tables-fauteuils' },
];
export const footerCols = [
  { title: 'Gammes', links: [
    { label: 'IgniteRF', href: '/gammes/ignite-rf' }, { label: 'FaceTite & AccuTite', href: '/gammes/ignite-rf#technologies' },
    { label: 'BodyTite · Morpheus8', href: '/gammes/ignite-rf#technologies' }, { label: 'Tables de massage', href: '/gammes/tables-fauteuils' },
    { label: 'Tables d’examen', href: '/gammes/tables-fauteuils' } ] },
  { title: 'Villes', links: [
    { label: 'Chirurgie esthétique Marrakech', href: '/villes/marrakech' }, { label: 'Chirurgie esthétique Casablanca', href: '/villes/casablanca' } ] },
  { title: 'MEDTCO', links: [
    { label: 'À propos', href: '/a-propos' }, { label: 'Espace médecins', href: '/gammes/ignite-rf#demo' }, { label: 'Événements', href: '/evenements' },
    { label: 'Service après-vente', href: '/sav' }, { label: 'Blog', href: '/blog' } ] },
];

export type City = { slug: string; name: string; arabic: string; region: string; intro: string; districts: string[] };
export const cities: City[] = [
  { slug: 'marrakech', name: 'Marrakech', arabic: 'مراكش', region: 'Marrakech-Safi',
    intro: 'De Guéliz à l’Hivernage, retrouvez les médecins de Marrakech équipés des technologies distribuées par MEDTCO — pour les patients de la ville comme pour ceux qui consultent pendant un séjour.',
    districts: ['Hivernage', 'Guéliz', 'Agdal', 'Palmeraie'] },
  { slug: 'casablanca', name: 'Casablanca', arabic: 'الدار البيضاء', region: 'Casablanca-Settat',
    intro: 'Retrouvez les chirurgiens plasticiens, dermatologues et médecins esthétiques de Casablanca équipés des technologies distribuées par MEDTCO — du Maârif à Anfa — et contactez directement leur cabinet.',
    districts: ['Maârif', 'Anfa', 'Gauthier', 'Racine', 'Californie', 'Bourgogne'] },
];

export type Doctor = { name: string; role: string; clinic: string; district: string; city: string; lat: number; lng: number; phone?: string; techs: string[]; website?: string; instagram?: string; photo?: string };
export const doctors: Doctor[] = [
  { name: 'Dr Mahrouch El Mehdi', role: 'Chirurgien plasticien', clinic: '58 Terrasse de la Menara, Rue El Jahed', district: 'Hivernage', city: 'marrakech', lat: 31.6225, lng: -8.0089, phone: '+212 5 24 44 81 53', techs: ['IgniteRF'], website: '#', instagram: '#', photo: '/images/dr-mahrouch.png' },
  { name: 'Dr [Nom Prénom]', role: 'Chirurgien plasticien', clinic: '[Cabinet / Clinique]', district: 'Guéliz', city: 'marrakech', lat: 31.6345, lng: -8.0103, techs: ['FaceTite', 'BodyTite', 'Morpheus8'] },
  { name: 'Dr [Nom Prénom]', role: 'Médecin esthétique', clinic: '[Cabinet / Clinique]', district: 'Agdal', city: 'marrakech', lat: 31.5956, lng: -7.9891, techs: ['QuantumRF', 'Morpheus8'] },
  { name: 'Dr [Nom Prénom]', role: 'Chirurgien plasticien', clinic: '[Cabinet / Clinique]', district: 'Palmeraie', city: 'marrakech', lat: 31.668, lng: -7.963, techs: ['BodyTite', 'FaceTite'] },
  { name: 'Dr [Nom Prénom]', role: 'Chirurgien plasticien', clinic: '[Cabinet / Clinique]', district: 'Maârif', city: 'casablanca', lat: 33.5822, lng: -7.6324, techs: ['FaceTite', 'BodyTite', 'Morpheus8'] },
  { name: 'Dr [Nom Prénom]', role: 'Dermatologue', clinic: '[Cabinet / Clinique]', district: 'Anfa', city: 'casablanca', lat: 33.591, lng: -7.665, techs: ['Morpheus8', 'AccuTite'] },
  { name: 'Dr [Nom Prénom]', role: 'Médecin esthétique', clinic: '[Cabinet / Clinique]', district: 'Gauthier', city: 'casablanca', lat: 33.5889, lng: -7.6266, techs: ['QuantumRF', 'Morpheus8'] },
  { name: 'Dr [Nom Prénom]', role: 'Chirurgien plasticien', clinic: '[Cabinet / Clinique]', district: 'Racine', city: 'casablanca', lat: 33.5915, lng: -7.6395, techs: ['BodyTite', 'QuantumRF'] },
  { name: 'Dr [Nom Prénom]', role: 'Dermatologue', clinic: '[Cabinet / Clinique]', district: 'Californie', city: 'casablanca', lat: 33.5415, lng: -7.624, techs: ['Morpheus8'] },
  { name: 'Dr [Nom Prénom]', role: 'Chirurgien plasticien', clinic: '[Cabinet / Clinique]', district: 'Bourgogne', city: 'casablanca', lat: 33.5985, lng: -7.6435, techs: ['FaceTite', 'AccuTite'] },
];

export const treatmentAreas = [
  { icon: 'face', title: 'Visage & cou', text: 'Ovale du visage, cou, zones délicates du contour des yeux.', techs: 'FaceTite · AccuTite · Morpheus8' },
  { icon: 'body', title: 'Corps', text: 'Ventre, bras, cuisses, dos : relâchement cutané et remodelage.', techs: 'BodyTite · QuantumRF · Morpheus8 Deep' },
  { icon: 'sparkle', title: 'Peau & texture', text: 'Grain de peau, pores, cicatrices d’acné, fermeté.', techs: 'Morpheus8 Burst' },
];
export const cityTreatments = [
  { img: '/images/facetite.png', kicker: 'FaceTite · AccuTite', title: 'Retendre l’ovale du visage et le cou', text: 'Radiofréquence sous-cutanée, mini-invasive, pour les relâchements modérés.' },
  { img: '/images/bodytite.png', kicker: 'BodyTite · QuantumRF', title: 'Remodeler et raffermir le corps', text: 'Ventre, bras, cuisses : une alternative quand la chirurgie n’est pas souhaitée.' },
  { img: '/images/morpheus8.png', kicker: 'Morpheus8 Burst', title: 'Améliorer la qualité de peau', text: 'Microneedling radiofréquence : texture, pores, cicatrices d’acné.' },
  { img: '/images/morpheus8-deep.png', kicker: 'Morpheus8 Burst Deep', title: 'Fermeté en profondeur', text: 'Radiofréquence fractionnée jusqu’à 7 mm pour les zones plus larges.' },
];
export const forWhom = [
  'Relâchement trop modéré pour un lifting, mais une peau trop peu élastique pour une liposuccion seule.',
  'Candidats à la chirurgie qui hésitent en raison de l’arrêt, des cicatrices ou de l’anesthésie générale.',
  'Patients déjà opérés avec un relâchement précoce, qui ne souhaitent pas réopérer.',
];

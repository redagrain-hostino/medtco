export interface Post {
	category: string;
	date?: string;
	title: string;
	excerpt: string;
	slug: string;
	content: string[];
}

export const categories: string[] = [
	'Tous',
	'Technologies',
	'Conseils patients',
	'Chirurgie esthétique',
	'Événements',
	'Actualités',
];

export const featured: Post = {
	category: 'Actualités',
	date: '17 septembre 2025',
	title: 'UrgoTouch : l’innovation qui transforme les cicatrices post-opératoires',
	excerpt:
		'Un laser qui agit dès le bloc opératoire pour optimiser la cicatrisation, déjà adopté par plusieurs cliniques de chirurgie esthétique au Maroc.',
	slug: 'urgotouch',
	content: [
		'La qualité de la cicatrisation est l’une des préoccupations majeures des patients en chirurgie esthétique. UrgoTouch intervient directement en fin d’intervention chirurgicale, au bloc opératoire, sous anesthésie.',
		'Son principe repose sur une élévation thermique contrôlée des berges de l’incision afin de moduler la réponse inflammatoire précoce et d’améliorer l’organisation des fibres de collagène.',
		'Intégré au protocole chirurgical dans plusieurs cliniques partenaires au Maroc, ce traitement complète l’approche globale portée par MEDTCO : des technologies validées et un suivi clinique rigoureux.',
	],
};

export const posts: Post[] = [
	{
		category: 'Conseils patients',
		date: '04 novembre 2025',
		title: 'FaceTite ou lifting : comment choisir ?',
		excerpt:
			'Relâchement modéré ou important, récupération, cicatrices : les critères à aborder avec votre médecin.',
		slug: 'facetite-ou-lifting',
		content: [
			'Entre le soin cosmétique et le lifting chirurgical, la radiofréquence sous-cutanée FaceTite s’adresse aux patients présentant un relâchement léger à modéré du bas du visage ou du cou.',
			'Lorsque l’excès cutané est important, le lifting reste la référence. Lorsqu’il est modéré et que le patient souhaite limiter l’éviction sociale et les cicatrices, le médecin peut proposer une approche mini-invasive.',
			'Seul un examen clinique en consultation permet de définir l’indication la plus adaptée à la qualité de votre peau et à vos attentes.',
		],
	},
	{
		category: 'Chirurgie esthétique',
		date: '22 octobre 2025',
		title: 'Chirurgie esthétique à Casablanca : bien choisir son praticien',
		excerpt:
			'Spécialité, inscription à l’Ordre, expérience de la technologie : la check-list avant la consultation.',
		slug: 'bien-choisir-praticien-casablanca',
		content: [
			'Choisir un praticien à Casablanca demande de vérifier plusieurs éléments objectifs : la spécialité médicale ou chirurgicale, l’inscription au Conseil de l’Ordre et la transparence du plan de traitement.',
			'N’hésitez pas à demander quelle plateforme est utilisée, quelles sont les suites attendues et comment est organisé le suivi post-procédure.',
			'L’annuaire MEDTCO recense les médecins équipés de nos technologies afin de faciliter votre prise de contact directe avec le cabinet.',
		],
	},
	{
		category: 'Technologies',
		date: '10 octobre 2025',
		title: 'Morpheus8 : comment se déroule une séance ?',
		excerpt:
			'Préparation, déroulé, suites : l’essentiel sur le microneedling par radiofréquence.',
		slug: 'morpheus8-seance',
		content: [
			'Morpheus8 associe le microneedling à l’émission fractionnée de radiofréquence bipolaire afin de stimuler le remodelage du derme et des tissus sous-cutanés.',
			'Après application d’une crème anesthésiante, le médecin adapte la profondeur de pénétration selon la zone (visage, cou ou corps). Une rougeur modérée peut persister 24 à 72 heures.',
			'Le nombre de séances (souvent 1 à 3) est déterminé lors de la consultation initiale.',
		],
	},
	{
		category: 'Chirurgie esthétique',
		date: '29 septembre 2025',
		title: 'Consulter à Marrakech pendant un séjour : ce qu’il faut prévoir',
		excerpt:
			'Consultation préalable, suivi et délais avant le retour : organiser son traitement sereinement.',
		slug: 'consulter-marrakech-sejour',
		content: [
			'De nombreux patients profitent d’un séjour à Marrakech pour consulter un chirurgien plasticien ou un médecin esthétique. Une préparation en amont reste indispensable.',
			'Prévoyez une première prise de contact avant votre arrivée, un délai suffisant sur place pour les contrôles post-acte, et les consignes de suivi avec votre praticien.',
		],
	},
	{
		category: 'Technologies',
		date: '12 septembre 2025',
		title: 'BodyTite Turbo : plus de puissance pour le remodelage du corps',
		excerpt:
			'Canule rigide de 25 cm, 60 W : ce que la version Turbo change pour les grandes zones.',
		slug: 'bodytite-turbo',
		content: [
			'Conçue pour les zones corporelles étendues comme l’abdomen, les cuisses ou les bras, la pièce à main BodyTite Turbo offre une puissance accrue et une portée adaptée.',
			'Le contrôle thermique double (interne et externe) en temps réel permet au praticien de travailler avec précision et sécurité.',
		],
	},
	{
		category: 'Conseils patients',
		date: '02 septembre 2025',
		title: 'Cicatrices d’acné : ce que disent les études sur la radiofréquence fractionnée',
		excerpt:
			'Les résultats publiés dans l’Aesthetic Surgery Journal, y compris sur les peaux mates.',
		slug: 'cicatrices-acne-rf',
		content: [
			'Les cicatrices d’acné atrophiques nécessitent une stimulation ciblée du derme sans altérer excessivement l’épiderme en surface.',
			'Les publications récentes montrent l’intérêt de la radiofréquence fractionnée par microneedling sur l’amélioration de la texture cutanée, y compris sur les phototypes plus foncés avec des paramètres adaptés.',
		],
	},
	{
		category: 'Événements',
		date: '25 août 2025',
		title: 'Expert to Expert Morpheus : retour sur la rencontre',
		excerpt: 'Les temps forts de la rencontre entre médecins utilisateurs.',
		slug: 'expert-to-expert-morpheus',
		content: [
			'Les journées Expert to Expert réunissent des praticiens expérimentés autour de cas cliniques concrets, de réglages de protocoles et de démonstrations en direct.',
			'Consultez notre page Événements pour recevoir les invitations aux prochaines masterclasses organisées au Maroc.',
		],
	},
];

export const allPosts: Post[] = [featured, ...posts];

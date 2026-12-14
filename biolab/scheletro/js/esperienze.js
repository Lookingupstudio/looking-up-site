/* Emi BioLab · SELECTED LEARNING EXPERIENCES (brief di Emi del 12/12/2026)
   Una voce = una esperienza. La stessa voce alimenta:
   - la griglia di education.html (Learning),
   - la pagina esperienza experience.html?id=<id>,
   - i collegamenti reciproci con Projects (campo "progetti" + elenco EMI.progetti qui sotto).
   Così un'esperienza che vive sia in Learning sia in Projects (es. Constellation of Matter)
   ha UN solo record: Projects la racconta dal suo punto di vista e rimanda qui, senza duplicare.
   Testi: copiati dal brief di Emi, non riscritti (solo i trattini lunghi diventano · ).
   In futuro questo file lo scrive il CRM, come contenuti.js.

   Campi:
   id, titolo, ente (istituzione per la griglia), luogo, anno, data (facoltativa)
   sintesi      frase breve della griglia (sezione 03 del brief)
   righe        righe di metadati sotto il titolo nella pagina (formato, programma, ecc.)
   ruolo        contributo di Emi BioLab (se il brief lo indica)
   overview[]   paragrafi "Overview" (se ci sono)
   descrizione[] paragrafi "Project description"
   contesto[]   paragrafi "Context"
   crediti[]    [ruolo, nomi]
   copertina    {src, alt} oppure {segnaposto: 'cosa va qui'}
   galleria[]   {src, alt} oppure {segnaposto: 'cosa va qui'}
   video        {src, poster} oppure null
   progetti[]   id da EMI.progetti
   collegate[]  id di altre esperienze collegate davvero
   pubblicazioni[] {titolo, nota, link}
*/
(function () {
  var E = window.EMI = window.EMI || {};
  var L = 'img/learning/';

  /* Progetti a cui un'esperienza può rimandare (pagina Projects). link null = non ancora in Projects */
  E.progetti = {
    'tramar': { titolo: 'TRAMAR', nota: 'Research & Development', link: 'projects.html#tramar' },
    'constellation-of-matter': { titolo: 'Constellation of Matter', nota: 'Alginate-based biomaterial surfaces', link: null }
  };

  E.esperienze = [
    {
      id: 'tramar-ocean-space',
      titolo: 'TRAMAR · Tavole Conviviali, Paesaggi in Movimento',
      ente: 'Ocean Space, TBA21 Academy',
      luogo: 'Venice', anno: '2025',
      sintesi: 'A collective exploration of brown algae as a biomaterial through alginate experimentation, textile structures and collaborative embroidery. Participants contributed to the making of the Convivial Tables tablecloth.',
      righe: [],
      ruolo: '',
      overview: [],
      descrizione: [
        'In collaboration with TBA21 Academy, I led a series of collective workshops exploring brown algae as a biomaterial through hands-on experimentation with alginate.',
        'Drawing on my research into alginate filaments and textile structures, I guided participants in producing and interlacing alginate threads through a collective embroidery process, contributing to the creation of the Convivial Tables tablecloth.',
        'The project also included an experimental text authored by me for AMALGAMA, the publication accompanying the initiative.'
      ],
      contesto: [], crediti: [],
      copertina: { src: L + 'tramar-ocean-space.jpg', alt: 'Participants working with biomaterials on the floor at Ocean Space, Venice' },
      galleria: [
        { src: L + 'tramar-ocean-space/sala-ocean-space.jpg', alt: 'Participants gathered in the hall of Ocean Space' },
        { src: L + 'tramar-ocean-space/tavolo-materiali.jpg', alt: 'Hands arranging alginate materials on the workshop table' },
        { src: L + 'tramar-ocean-space/ricamo-mani.jpg', alt: 'A participant embroidering alginate threads onto green fabric' },
        { src: L + 'tramar-ocean-space/filo-verde.jpg', alt: 'A green alginate filament on the table' },
        { src: L + 'tramar-ocean-space/partecipanti.jpg', alt: 'Participants experimenting with alginate at the tables' },
        { src: L + 'tramar-ocean-space/filamenti.jpg', alt: 'Translucent alginate filaments' },
        { src: L + 'tramar-ocean-space/tovaglia-dettaglio.jpg', alt: 'Detail of the collective embroidery' },
        { src: L + 'tramar-ocean-space/matassa.jpg', alt: 'A hand holding a skein of alginate thread' },
        { segnaposto: 'Relevant pages from the AMALGAMA publication' }
      ],
      video: null,
      progetti: ['tramar'],
      collegate: ['tramar-sagra-dell-alga'],
      pubblicazioni: [{ titolo: 'AMALGAMA', nota: 'Experimental text by Emi BioLab', link: 'projects.html#publications' }]
    },
    {
      id: 'practices-of-dowsing',
      titolo: 'Practices of Dowsing: Activating Biomatter',
      ente: 'Fondazione Bevilacqua La Masa',
      luogo: 'Venice', anno: '2025',
      sintesi: 'A collective workshop exploring biomaterials through embodied practices, situated knowledge and sensory experimentation. Participants created perceptive rods using lagoon-derived matter and self-produced biomaterials, reimagining dowsing as a feminist technology.',
      righe: ['Part of the European Month of Creativity · CreAer 3.0'],
      ruolo: '',
      overview: [],
      descrizione: [
        'Co-led with artist Camilla Dalmazio, this workshop explored biomaterials through embodied practices, situated knowledge and collective experimentation.',
        'Combining a theoretical introduction to dowsing as a sensitive practice of listening and world-making with hands-on material exploration, participants created perceptive rods using lagoon-derived matter, including algae, wood and shells, alongside self-produced biomaterials.',
        'Reimagined as a feminist technology, the divining rod became a tool for engaging with living and fluid matter, opening up new ways of sensing, relating to and mapping the watery bodies and materialities around us.'
      ],
      contesto: [], crediti: [],
      copertina: { src: L + 'dowsing-bevilacqua.jpg', alt: 'Workshop participants at a long table in a Venetian hall' },
      galleria: [
        { src: L + 'practices-of-dowsing/sala-tavolo.jpg', alt: 'The long workshop table in the hall of Fondazione Bevilacqua La Masa' },
        { src: L + 'practices-of-dowsing/mani-ciotole.jpg', alt: 'Hands mixing materials in small bowls' },
        { src: L + 'practices-of-dowsing/partecipante-bacchetta.jpg', alt: 'A participant working on a perceptive rod' },
        { src: L + 'practices-of-dowsing/campana-alghe.jpg', alt: 'A glass holding green lagoon algae' },
        { src: L + 'practices-of-dowsing/costruzione-bacchetta.jpg', alt: 'Participants building a rod with wood and biomaterials' },
        { src: L + 'practices-of-dowsing/bacchette-alghe.jpg', alt: 'Rods wrapped with algae and biomaterial' }
      ],
      video: null, progetti: [], collegate: [], pubblicazioni: []
    },
    {
      id: 'constellation-of-matter',
      titolo: 'Constellation of Matter',
      ente: 'AWAi Association',
      luogo: 'Venice', anno: '2025',
      sintesi: 'A participatory workshop within the exhibition Hide and Seek, exploring collective making through alginate-based biomaterials. Participants created ephemeral textile surfaces that came together as a collective landscape, continuing to transform through their interaction with the garden environment.',
      righe: [],
      ruolo: 'Participatory workshop developed by Emi BioLab as part of the exhibition Hide and Seek.',
      overview: [],
      descrizione: [
        'Led by Emi BioLab, the workshop invited ten participants to explore alginate-based biomaterials through an intuitive and sensory approach to collective making.',
        'Following an introduction to the materials, participants created individual ephemeral textile surfaces using alginate mixtures, enriched with botanical pigments and other natural elements.',
        'Each participant developed a unique material composition, spread onto wooden boards to dry and transform. Together, these individual surfaces formed a collective landscape of material constellations.',
        'The resulting works remained in the garden throughout the exhibition, where they continued to interact with their surroundings. Exposed to environmental conditions, the surfaces absorbed moisture, dried, and gradually changed in colour and texture.',
        'The workshop thus extended beyond the moment of making, allowing the materials to evolve through their ongoing relationship with the lagoon environment.'
      ],
      contesto: [], crediti: [],
      copertina: { src: L + 'constellation-hide-and-seek.jpg', alt: 'Participants experimenting with materials in a garden' },
      galleria: [
        { src: L + 'constellation-of-matter/composizioni.jpg', alt: 'Individual alginate compositions with pigments on white boards' },
        { src: L + 'constellation-of-matter/tavola-materiali.jpg', alt: 'Shells, pigments and materials laid out in the garden' },
        { src: L + 'constellation-of-matter/mano-superficie.jpg', alt: 'A hand spreading a green alginate surface' },
        { src: L + 'constellation-of-matter/partecipanti.jpg', alt: 'Participants sitting together in the garden' },
        { src: L + 'constellation-of-matter/filo-azzurro.jpg', alt: 'Blue alginate threads lifted from a bowl' },
        { src: L + 'constellation-of-matter/superficie-prato.jpg', alt: 'A dried alginate surface resting on the grass' }
      ],
      video: null, progetti: ['constellation-of-matter'], collegate: [], pubblicazioni: []
    },
    {
      id: 'alchimia-domestica-lagunare',
      titolo: 'Alchimia domestica lagunare',
      ente: 'NoDamage Art · Aria Nuova',
      luogo: 'Venice', anno: '2026',
      sintesi: 'A sensory exploration of alginate-based yarns, bringing together lagoon matter, domestic spaces and collective gestures.',
      righe: ['Participatory workshop · 2026'],
      ruolo: '',
      overview: [],
      descrizione: [
        'Set within a house hosting the exhibition Aria Nuova, the workshop explored the relationship between domestic life and the Venetian Lagoon through the making of alginate-based yarns.',
        "Drawing on Emi BioLab's ongoing material research, participants were introduced to alginate and invited to experiment with it through sensory, hands-on processes, incorporating lagoon elements such as algae and shells.",
        'Gathered around circular tables, participants shared a collective experience that evoked an alchemical ritual: a space for observing, handling and transforming matter, bringing the material presence of the lagoon into dialogue with the gestures and rhythms of domestic life.'
      ],
      contesto: [], crediti: [],
      copertina: { segnaposto: 'Participants gathered around circular tables' },
      galleria: [
        { segnaposto: 'The domestic environment hosting the activity' },
        { segnaposto: 'Alginate yarn experimentation' },
        { segnaposto: 'Algae, shells and other material elements' },
        { segnaposto: 'Details of the collective making process' }
      ],
      video: null, progetti: [], collegate: [], pubblicazioni: []
    },
    {
      id: 'tramar-sagra-dell-alga',
      titolo: 'TRAMAR · Biomaterials and Seaweed Weaving',
      ente: "AMALGAMA · Sagra dell'Alga · Cinema Galleggiante, Microclima",
      luogo: 'Sacca Fisola, Venice', anno: '2026', data: '29 August 2026',
      sintesi: 'An open, participatory exploration of lagoon matter through alginate-based biomaterials. Participants combined seasonal algae, shell powders and natural pigments with alginate, investigating material interactions, textures and colours through hands-on experimentation and individual compositions.',
      righe: ["Sagra dell'Alga · AMALGAMA Research Project"],
      ruolo: 'Workshop led by Emi BioLab (Carola Emanuela Godja)',
      overview: [
        "Developed as part of Sagra dell'Alga, the Seaweed Festival organised within the AMALGAMA research project, this workshop explored the encounter between lagoon-derived matter and bio-based materials through an open, participatory format.",
        'Moving beyond a conventional workshop structure, the activity took the form of an open material table: a space for observation, tactile exploration, experimentation and exchange.',
        'At its centre was an alginate-based biomaterial prepared by Emi BioLab, which participants could combine with different elements collected from the Venetian Lagoon, including fresh and dried algae from different species and seasons, shell powders and natural pigments.',
        'Through these combinations, participants explored how different materials interact with alginate, observing variations in colour, texture, consistency and material behaviour.',
        'The experimentation also opened up conversations about the origin of lagoon matter, its properties, chemical composition and potential interactions within new material combinations.',
        'Each participant created an individual sample on a glass slide, developing a personal visual and material composition to take home. These small acts of making became opportunities to share observations, exchange knowledge and discover different ways of engaging with the material diversity of the lagoon.',
        'Rather than approaching algae solely as a resource or ingredient, the workshop presented them as situated matter, whose seasonal variations, properties and interactions can open new perspectives for biodesign.'
      ],
      descrizione: [],
      contesto: [
        "Sagra dell'Alga (The Seaweed Festival) took place on 29 August 2026 at Sacca Fisola, Venice, as part of the Cinema Off programme of Cinema Galleggiante, a project by Microclima.",
        'The festival invited participants to engage with the presence of seaweeds in the Venetian Lagoon through food, sounds, stories and participatory practices, exploring possible new relationships with lagoon ecologies.',
        'The event was part of AMALGAMA, a research project curated by Chiara Famengo, in collaboration with Barena Bianca and Tocia! Cucina e Comunità.',
        'The project was funded by the European Commission through TIDAL ArtS, as part of the Restore our Ocean and Waters by 2030 mission.',
        'The festival was organised in collaboration with ISMAR-CNR and the Biodiversity Gateway of NBFC Italy.'
      ],
      crediti: [
        ['Workshop design and facilitation', 'Emi BioLab (Carola Emanuela Godja)'],
        ['AMALGAMA research project curator', 'Chiara Famengo'],
        ['Collaborating organisations', 'Barena Bianca (Fabio Cavallari and Pietro Consolandi); Tocia! Cucina e Comunità (Marco Bravetti and Fulvia Larena)'],
        ['Scientific and institutional collaboration', 'ISMAR-CNR; Biodiversity Gateway of NBFC Italy'],
        ['Funding', 'European Commission through TIDAL ArtS, as part of the Restore our Ocean and Waters by 2030 mission.'],
        ['Event context', "Sagra dell'Alga, Cinema Off programme of Cinema Galleggiante · Microclima."]
      ],
      copertina: { segnaposto: 'The open material table' },
      galleria: [
        { segnaposto: 'Fresh and dried lagoon algae' },
        { segnaposto: 'Shell powders, pigments and alginate mixtures' },
        { segnaposto: 'Participants combining and experimenting with materials' },
        { segnaposto: 'Individual samples on glass slides' },
        { segnaposto: "The wider Sagra dell'Alga environment" }
      ],
      video: null, progetti: ['tramar'], collegate: ['tramar-ocean-space'], pubblicazioni: []
    },
    {
      id: 'biodesign-yarns',
      titolo: 'Biodesign Yarns: Working with Algae',
      ente: 'The Human Safety Net',
      luogo: 'Venice', anno: '2026',
      sintesi: 'An introductory hands-on workshop exploring biodesign and alginate-based yarns. Participants discovered how alginate can be transformed into soft, translucent filaments through guided experimentation and direct engagement with the material.',
      righe: [],
      ruolo: 'Introductory workshop led by Emi BioLab (Carola Emanuela Godja)',
      overview: [
        'This introductory workshop offered an opportunity to discover biodesign through hands-on experimentation with alginate, a natural polysaccharide extracted from brown seaweed.',
        "The session began with a brief introduction to Emi BioLab's ongoing research into biodesign and alginate as a material for design, exploring its properties and potential for transformation.",
        'Participants were then invited to experiment directly with prepared alginate mixtures, discovering how this material could be transformed into soft, translucent biomaterial yarns through simple gestures and guided practical activities.',
        'Each participant created small yarn samples to take home, extending the experience beyond the workshop and allowing for further observation of the material and its transformations over time.',
        'Throughout the session, particular attention was given to the gestures, care and observation involved in working with materials, encouraging curiosity and a direct, sensory relationship with matter.'
      ],
      descrizione: [], contesto: [], crediti: [],
      copertina: { segnaposto: 'Participants extruding alginate filaments' },
      galleria: [
        { segnaposto: 'The workshop setting' },
        { segnaposto: 'Prepared alginate mixtures' },
        { segnaposto: 'Details of yarn formation and textures' },
        { segnaposto: 'Individual samples created during the workshop' }
      ],
      video: null, progetti: [], collegate: [], pubblicazioni: []
    }
  ];

  E.esperienza = function (id) { return E.esperienze.filter(function (x) { return x.id === id; })[0]; };
  /* esperienze che rimandano a un progetto (per i link reciproci da Projects) */
  E.esperienzePerProgetto = function (pid) { return E.esperienze.filter(function (x) { return x.progetti.indexOf(pid) >= 0; }); };
})();

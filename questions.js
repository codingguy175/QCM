export const quizData = [
  {
    id: "ias",
    title: "Infections Associées aux Soins (IAS)",
    description: "Épidémiologie, critères diagnostiques, facteurs de risque et mesures de prévention en milieu de soins.",
    questions: [
      {
        id: "ias_1",
        text: "Quelle est la définition temporelle standard d'une Infection Associée aux Soins (IAS) contractée en milieu hospitalier, en dehors de toute intervention chirurgicale ?",
        options: [
          "A. Toute infection survenant dès l'admission du patient à l'hôpital.",
          "B. Une infection qui apparaît au moins 24 heures après l'admission.",
          "C. Une infection qui apparaît au moins 48 heures après l'admission, ou au-delà si le délai d'incubation est connu.",
          "D. Une infection survenant dans les 7 jours suivant la sortie de l'hôpital.",
          "E. Une infection cliniquement apparente dès les 12 premières heures d'hospitalisation."
        ],
        correct: [2],
        type: "single",
        explanation: "La règle générale définit comme associée aux soins toute infection apparaissant **au moins 48 heures** après l'admission (si elle n'était ni présente ni en incubation à l'entrée). Pour les infections du site opératoire, ce délai est de **30 jours** (ou **90 jours** en cas de pose de matériel prothétique)."
      },
      {
        id: "ias_2",
        text: "Concernant les infections urinaires sur sonde (IUS), quels facteurs parmi les suivants majorent significativement le risque de bactériurie ? (Sélectionnez les réponses exactes)",
        options: [
          "A. La durée du cathétérisme urinaire.",
          "B. Le sexe masculin.",
          "C. L'absence de système de drainage clos.",
          "D. Le non-respect des règles d'asepsie lors de la pose.",
          "E. L'alcalinisation active des urines par le patient."
        ],
        correct: [0, 2, 3],
        type: "multiple",
        explanation: "Le risque d'infection urinaire sur sonde augmente de 3 à 8% par jour de maintien de la sonde (la durée de pose est le facteur principal). Le système clos (sac de drainage connecté hermétiquement) réduit fortement la contamination ascendante. Le respect de l'asepsie à la pose est crucial. Le sexe féminin est un facteur de risque (et non masculin) en raison de la brièveté de l'urètre."
      },
      {
        id: "ias_3",
        text: "Quelle est la mesure d'hygiène la plus simple, la plus efficace et la plus importante pour prévenir la transmission croisée des micro-organismes multirésistants (BMR) à l'hôpital ?",
        options: [
          "A. Le port systématique de gants stériles pour tout contact avec le patient.",
          "B. La désinfection quotidienne des murs de la chambre du patient.",
          "C. La friction hydro-alcoolique (FHA) des mains selon les '5 indications' de l'OMS.",
          "D. L'administration d'une antibioprophylaxie systématique aux patients hospitalisés.",
          "E. L'utilisation d'une blouse stérile pour tous les visiteurs."
        ],
        correct: [2],
        type: "single",
        explanation: "La friction hydro-alcoolique (FHA) des mains est la mesure clé de prévention de la transmission croisée. Elle est plus rapide, plus efficace sur les bactéries et mieux tolérée que le lavage simple à l'eau et au savon. Le port de gants ne remplace jamais l'hygiène des mains et nécessite une FHA après retrait."
      },
      {
        id: "ias_4",
        text: "Un patient porteur d'une sonde urinaire à demeure présente une fièvre à 38,8°C associée à des frissons et une douleur de la fosse lombaire gauche. L'ECBU révèle une bactériurie à Escherichia coli ESBL (productrice de bêta-lactamase à spectre élargi). Quelles sont les conduites recommandées ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Prescrire une antibiothérapie probabiliste immédiate sans attendre l'antibiogramme.",
          "B. Instaurer des précautions complémentaires de type 'Contact' (PCC).",
          "C. Remplacer ou retirer la sonde urinaire sous couverture antibiotique si elle est en place depuis plus de 7-14 jours.",
          "D. Réaliser des lavages de vessie quotidiens avec des solutions antiseptiques.",
          "E. Isoler le patient dans une chambre individuelle ou regrouper avec d'autres patients porteurs de la même BMR."
        ],
        correct: [1, 2, 4],
        type: "multiple",
        explanation: "Pour les bactéries multirésistantes (comme E. coli ESBL), des précautions complémentaires de type 'Contact' (PCC) sont indiquées (chambre seule, surblouse et gants pour les soins directs). Si la sonde est en place et qu'une infection parenchymateuse (pyélonéphrite) est suspectée, il faut la changer ou la retirer. Les lavages de vessie antiseptiques sont contre-indiqués car ils favorisent la migration bactérienne ascendante."
      },
      {
        id: "ias_5",
        text: "Pour une infection du site opératoire (ISO) survenant après la mise en place d'une prothèse totale de hanche, quel est le délai post-opératoire maximal pour que cette infection soit classée comme associée aux soins selon les critères internationaux ?",
        options: [
          "A. 30 jours.",
          "B. 90 jours.",
          "C. 6 mois.",
          "D. 1 an (12 mois).",
          "E. Il n'y a pas de limite de temps pour le matériel prothétique."
        ],
        correct: [1],
        type: "single",
        explanation: "Selon les définitions révisées (CDC/Spas), pour les infections de site opératoire avec pose de matériel prothétique (implants, prothèses), le délai de surveillance et d'imputation aux soins est fixé à **90 jours** (auparavant 1 an)."
      },
      {
        id: "ias_6",
        text: "Concernant la pose et l'entretien des cathéters veineux centraux (CVC), quelles mesures permettent de réduire le taux d'infections liées au cathéter ? (Sélectionnez les réponses exactes)",
        options: [
          "A. L'application de précautions d'asepsie maximale lors de l'insertion (calot, masque, blouse stérile, gants stériles, grand champ stérile).",
          "B. L'antisepsie cutanée de préférence avec de la chlorhexidine alcoolique à 2%.",
          "C. Le remplacement systématique et programmé du CVC tous les 7 jours de manière préventive.",
          "D. L'utilisation de pansements transparents semi-perméables permettant de surveiller le point de ponction.",
          "E. La désinfection des embouts de connexion avant chaque manipulation."
        ],
        correct: [0, 1, 3, 4],
        type: "multiple",
        explanation: "Les précautions maximales à la pose et la chlorhexidine alcoolique réduisent considérablement la contamination à l'insertion. Le pansement transparent et la désinfection active des connecteurs préviennent la contamination ascendante. En revanche, le changement systématique programmé d'un cathéter central n'est pas recommandé et augmente le risque mécanique ; il ne doit être retiré ou changé qu'en cas de suspicion d'infection ou de dysfonctionnement."
      },
      {
        id: "ias_7",
        text: "Dans le cadre de l'antibioprophylaxie chirurgicale visant à prévenir les infections du site opératoire, quelle est la règle d'administration temporelle correcte ?",
        options: [
          "A. Débuter l'antibiotique par voie orale 3 jours avant l'intervention chirurgicale.",
          "B. Administrer la première dose par voie intraveineuse dans l'heure précédant l'incision chirurgicale.",
          "C. Injecter l'antibiotique uniquement après la fermeture cutanée pour éviter la sélection de germes.",
          "D. Maintenir l'antibiothérapie systématiquement pendant 5 jours après l'opération.",
          "E. Administrer l'antibioprophylaxie uniquement en cas d'apparition d'une fièvre post-opératoire."
        ],
        correct: [1],
        type: "single",
        explanation: "L'antibioprophylaxie chirurgicale doit être administrée par voie IV **dans les 60 minutes précédant l'incision** (ou 120 minutes pour la vancomycine) afin d'assurer une concentration tissulaire efficace d'antibiotique au moment du premier contact bactérien. Sa durée totale doit être la plus courte possible, généralement limitée à l'intervention (ou <24 heures)."
      },
      {
        id: "ias_8",
        text: "Un patient hospitalisé développe une diarrhée profuse à Clostridioides difficile. Quelles mesures d'hygiène et environnementales spécifiques doivent être immédiatement mises en place ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Friction hydro-alcoolique exclusive des mains car elle détruit les spores de C. difficile.",
          "B. Lavage des mains à l'eau et au savon doux, suivi d'une friction hydro-alcoolique (l'action mécanique du lavage élimine les spores).",
          "C. Désinfection des surfaces et du matériel de la chambre avec un produit sporicidaire (ex. eau de Javel ou peroxyde d'hydrogène).",
          "D. Établissement de précautions complémentaires de type 'Contact' (PCC).",
          "E. Utilisation préférentielle de matériel médical à usage unique ou dédié exclusivement au patient."
        ],
        correct: [1, 2, 3, 4],
        type: "multiple",
        explanation: "Les spores de Clostridioides difficile sont particulièrement résistantes aux solutions hydro-alcooliques seules. Il est donc indispensable d'associer un lavage mécanique des mains à l'eau et au savon (pour éliminer les spores) suivi de la friction. Le nettoyage de la chambre doit utiliser des désinfectants sporicides (comme le chlore/l'eau de Javel). Les précautions contact (chambre seule, gants, surblouses) et le matériel dédié sont obligatoires."
      },
      {
        id: "ias_9",
        text: "Quelle différence fondamentale distingue la 'colonisation' bactérienne de l' 'infection associée aux soins' chez un patient hospitalisé ?",
        options: [
          "A. La colonisation ne concerne que des bactéries multirésistantes (BMR).",
          "B. L'infection est définie par la présence de signes cliniques ou biologiques de réponse inflammatoire (fièvre, pus, hyperleucocytose) liés à la présence du germe, alors que la colonisation n'induit aucune réaction tissulaire.",
          "C. La colonisation ne nécessite aucun isolement géographique du patient.",
          "D. L'infection se traite uniquement par chirurgie, alors que la colonisation se traite par antibiotiques.",
          "E. Il n'y a aucune différence, ce sont deux termes synonymes."
        ],
        correct: [1],
        type: "single",
        explanation: "La colonisation est la présence et la multiplication d'un micro-organisme sur la peau ou les muqueuses sans causer de réaction inflammatoire ou immunitaire chez l'hôte (aucun symptôme). L'infection implique une invasion tissulaire entraînant des manifestations cliniques (fièvre, douleur, écoulement) ou biologiques. La colonisation ne doit pas être traitée par antibiotique (risque de sélection de résistance)."
      },
      {
        id: "ias_10",
        text: "Concernant les 'précautions standard' en hygiène hospitalière, quelles propositions parmi les suivantes sont correctes ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Elles doivent être appliquées pour TOUS les patients hospitalisés, quel que soit leur statut infectieux suspecté ou connu.",
          "B. Elles incluent le port systématique de lunettes de protection pour tout contact avec un patient.",
          "C. Elles recommandent le lavage des mains ou la friction hydro-alcoolique entre chaque patient et après tout contact avec des liquides biologiques.",
          "D. Elles imposent la prise en charge immédiate en cas d'accident d'exposition au sang (AES) avec lavage et application d'antiseptique.",
          "E. Elles ne s'appliquent qu'aux soignants en chirurgie."
        ],
        correct: [0, 2, 3],
        type: "multiple",
        explanation: "Les précautions standard sont la base de la prévention de la transmission en milieu de soins et s'appliquent à tous les patients, dans tous les services. Le port de lunettes n'est requis que s'il existe un risque de projection de liquides biologiques. L'hygiène des mains systématique et la conduite à tenir immédiate en cas d'AES (lavage abondant, antiseptique, déclaration dans les 4 heures) en font partie intégrante."
      }
    ]
  },
  {
    id: "hsv_vzv",
    title: "Infections à HSV et VZV",
    description: "Herpès Simplex Virus 1 et 2, Varicelle et Zona. Diagnostic clinique, complications et traitements antiviraux.",
    questions: [
      {
        id: "hsv_1",
        text: "Une patiente de 28 ans est admise aux urgences pour céphalées intenses, fièvre à 39,5°C, troubles du comportement et aphasie d'apparition brutale. Quel diagnostic devez-vous évoquer en priorité et quelle conduite immédiate s'impose ?",
        options: [
          "A. Méningite à méningocoque ; prescription de Ceftriaxone IV immédiate.",
          "B. Encéphalite herpétique ; réalisation d'une PL puis début immédiat d'Aciclovir IV sans attendre les résultats de la PCR.",
          "C. Accident vasculaire cérébral sylvien gauche ; thrombolyse immédiate.",
          "D. Accès grave de paludisme ; frottis-goutte épaisse en urgence et traitement par Artésunate.",
          "E. Abcès cérébral à pyogènes ; antibiothérapie par métronidazole et céfotaxime."
        ],
        correct: [1],
        type: "single",
        explanation: "L'encéphalite herpétique (due majoritairement à HSV-1) associe un syndrome méningé fébrile à des signes de localisation temporale (aphasie, troubles psychiatriques). C'est une extrême urgence thérapeutique. Le traitement par **Aciclovir intraveineux (10 mg/kg toutes les 8h)** doit être débuté immédiatement après la ponction lombaire (PL), sans attendre le résultat de la PCR HSV dans le LCR, car le pronostic vital et fonctionnel dépend de la rapidité du traitement."
      },
      {
        id: "hsv_2",
        text: "Concernant la gingivostomatite herpétique aiguë, qui est la forme clinique typique de la primo-infection à HSV-1 chez l'enfant, quelles affirmations sont exactes ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Elle associe une fièvre élevée, des adénopathies cervicales douloureuses et des lésions vésiculo-ulcéreuses diffuses de la cavité buccale.",
          "B. Le traitement repose sur l'Aciclovir per os pour tous les enfants, quelle que soit la tolérance alimentaire.",
          "C. La dysphagie majeure peut entraîner une déshydratation aiguë nécessitant l'hospitalisation.",
          "D. L'évolution est spontanément résolutive sans séquelles en 10 à 15 jours dans la majorité des cas.",
          "E. Elle récidive sous la même forme clinique généralisée plusieurs fois par an."
        ],
        correct: [0, 2, 3],
        type: "multiple",
        explanation: "La primo-infection herpétique chez l'enfant se manifeste souvent par une gingivostomatite aiguë douloureuse empêchant l'alimentation (risque de déshydratation). Elle guérit spontanément en 2 semaines. Les récurrences ultérieures se feront sous forme localisée d'herpès labial ('bouton de fièvre') et non de gingivostomatite généralisée. L'Aciclovir oral est réservé aux formes sévères ou très précoces (<72h)."
      },
      {
        id: "hsv_3",
        text: "Une femme enceinte de 36 semaines d'aménorrhée (3e trimestre), non immunisée contre la varicelle, est en contact étroit avec son fils qui présente une varicelle floride. Quelle complication foetale/néonatale redoute-t-on le plus à ce stade de la grossesse ?",
        options: [
          "A. Le syndrome de varicelle congénitale (hypoplasie des membres, cicatrices cutanées, microcéphalie).",
          "B. Une embryopathie avec cardiopathie congénitale complexe.",
          "C. Une varicelle néonatale grave (grave infection disséminée chez le nouveau-né si la mère accouche dans les jours entourant l'éruption).",
          "D. Une mort fœtale in utero par anémie fœtale aiguë.",
          "E. Il n'y a aucun risque infectieux pour le fœtus ou le nouveau-né au troisième trimestre."
        ],
        correct: [2],
        type: "single",
        explanation: "Le syndrome de varicelle congénitale (malformations) survient lors d'une infection maternelle avant 20 semaines d'aménorrhée. En fin de grossesse (3e trimestre), le risque majeur est la **varicelle néonatale grave** si la mère développe la varicelle entre 5 jours avant et 2 jours après l'accouchement, car le nouveau-né est exposé au virus sans bénéficier des anticorps maternels protecteurs."
      },
      {
        id: "hsv_4",
        text: "Un patient de 65 ans consulte pour une éruption vésiculeuse unilatérale localisée sur le front, la paupière supérieure gauche et l'aile du nez, accompagnée de douleurs brûlantes intenses. Quelles sont les propositions correctes ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Cette présentation clinique correspond à un zona ophtalmique gauche.",
          "B. La présence de lésions sur l'aile du nez (signe de Hutchinson) témoigne d'une atteinte du rameau nasal externe et impose un examen ophtalmologique urgent.",
          "C. Le traitement antiviral par Valaciclovir per os doit être débuté idéalement dans les 72 heures suivant l'éruption.",
          "D. Les corticoïdes locaux en collyre doivent être prescrits d'emblée par le généraliste en cas de rougeur oculaire.",
          "E. Le risque majeur à long terme est la survenue de douleurs neuropathiques post-zostériennes (DPZ)."
        ],
        correct: [0, 1, 2, 4],
        type: "multiple",
        explanation: "Il s'agit d'un zona dans le territoire du nerf ophtalmique (V1). Le signe de Hutchinson (atteinte du nez) est fortement corrélé à une atteinte oculaire (kératite, irite). Un examen ophtalmologique à la lampe à fente est indispensable. Le traitement antiviral (Valaciclovir) accélère la guérison et diminue le risque de douleurs post-zostériennes. Les collyres corticoïdes ne doivent **jamais** être prescrits sans avis ophtalmologique (risque de perforation cornéenne si kératite herpétique associée)."
      },
      {
        id: "hsv_5",
        text: "Concernant l'herpès néonatal, quelle est la principale voie de transmission du virus (HSV-2) au nouveau-né ?",
        options: [
          "A. Transmission transplacentaire hématogène au cours du premier trimestre de la grossesse.",
          "B. Contamination ascendante ou directe lors du passage dans la filière génitale lors de l'accouchement (per-partum).",
          "C. Inhalation de gouttelettes respiratoires infectées à la maternité.",
          "D. Transmission par l'allaitement maternel exclusif.",
          "E. Transmission d'origine alimentaire par le lait maternisé."
        ],
        correct: [1],
        type: "single",
        explanation: "L'herpès néonatal est contracté dans plus de **85% des cas lors de l'accouchement (per-partum)** par contact direct du nouveau-né avec les sécrétions vaginales maternelles infectées par HSV-2 (souvent lors d'une excrétion asymptomatique ou d'une poussée d'herpès génital actif chez la mère). Le traitement repose sur l'Aciclovir IV en extrême urgence."
      },
      {
        id: "hsv_6",
        text: "Un patient se présente avec une suspicion d'herpès oculaire. Quels sont les éléments cliniques et thérapeutiques importants à connaître ? (Sélectionnez les réponses exactes)",
        options: [
          "A. L'atteinte cornéenne se manifeste typiquement par une kératite dendritique visible après instillation de fluorescéine.",
          "B. L'utilisation de corticoïdes en collyre en monothérapie est le traitement de choix.",
          "C. Les corticoïdes locaux en collyre sont formellement contre-indiqués en cas de kératite épithéliale active sans couverture antivirale.",
          "D. Le traitement repose sur des collyres ou pommades ophtalmiques antiviraux (ex. Ganciclovir ou Aciclovir).",
          "E. L'herpès oculaire peut conduire à une cécité cornéenne par récurrences successives."
        ],
        correct: [0, 2, 3, 4],
        type: "multiple",
        explanation: "La kératite dendritique (en forme de branche d'arbre) est caractéristique de l'infection herpétique épithéliale. L'application de corticoïdes locaux sans antiviral favorise la multiplication virale et peut entraîner un ulcère géographique géant ou une perforation cornéenne. Le traitement utilise des antiviraux locaux (pommade/collyre) parfois associés à des antiviraux oraux."
      },
      {
        id: "hsv_7",
        text: "Quelle est la stratégie recommandée pour la prise en charge d'un herpès labial récurrent simple (fréquence < 6 poussées par an) chez un sujet immunocompétent ?",
        options: [
          "A. Prescription systématique de Valaciclovir par voie orale pendant 6 mois en traitement préventif continu.",
          "B. Hospitalisation en isolement pour administration d'Aciclovir intraveineux.",
          "C. Traitement purement symptomatique (antalgiques, antiseptiques locaux), les antiviraux topiques ayant une efficacité très limitée.",
          "D. Application de crèmes contenant des corticoïdes puissants pour réduire l'inflammation locale.",
          "E. Antibiothérapie par voie orale systématique."
        ],
        correct: [2],
        type: "single",
        explanation: "Pour les récurrences peu fréquentes d'herpès labial chez l'immunocompétent, le traitement est purement symptomatique. Les crèmes antivirales n'apportent qu'un bénéfice marginal (gain de quelques heures sur la guérison). Les corticoïdes locaux sont contre-indiqués. Un traitement suppressif oral (ex. Valaciclovir au long cours) n'est indiqué que si la fréquence est supérieure à **6 récurrences par an**."
      },
      {
        id: "hsv_8",
        text: "Quelles sont les complications potentielles graves d'une varicelle survenant chez un adulte immunocompétent ? (Sélectionnez les réponses exactes)",
        options: [
          "A. La pneumopathie varicelleuse aiguë, caractérisée par une détresse respiratoire et une toux sèche fébrile.",
          "B. Une surinfection bactérienne cutanée sévère (à Staphylococcus aureus ou Streptococcus pyogenes) pouvant mener à un choc toxique.",
          "C. L'encéphalite ou la cérébellite varicelleuse (ataxie cérébelleuse).",
          "D. La survenue d'un cancer de la peau au niveau des cicatrices.",
          "E. Une thrombopénie avec syndrome hémorragique."
        ],
        correct: [0, 1, 2, 4],
        type: "multiple",
        explanation: "La varicelle chez l'adulte est beaucoup plus sévère que chez l'enfant. La pneumopathie varicelleuse (souvent hypoxiante) est redoutable (particulièrement chez la femme enceinte ou le fumeur). Les surinfections cutanées bactériennes facilitées par le grattage peuvent être graves. L'ataxie cérébelleuse et les complications neurologiques font partie des atteintes classiques."
      },
      {
        id: "hsv_9",
        text: "Quelle est la prise en charge de première intention recommandée pour un zona localisé chez un patient immunodéprimé (par exemple sous chimiothérapie active) ?",
        options: [
          "A. Abstention thérapeutique et surveillance simple à domicile.",
          "B. Prescription de Valaciclovir oral à faible dose pendant 5 jours.",
          "C. Hospitalisation urgente pour administration d'Aciclovir par voie intraveineuse (10 mg/kg toutes les 8 heures).",
          "D. Application d'une pommade corticoïde sur l'ensemble des dermatomes concernés.",
          "E. Administration exclusive d'immunoglobulines polyvalentes en intramusculaire."
        ],
        correct: [2],
        type: "single",
        explanation: "Chez l'immunodéprimé, l'infection à VZV (zona ou varicelle) présente un risque élevé de dissémination systémique, cutanée et viscérale (pneumopathie, hépatite, encéphalite). La prise en charge impose une hospitalisation pour un traitement **antiviral intraveineux (Aciclovir IV)** d'urgence, à débuter sans retard."
      },
      {
        id: "hsv_10",
        text: "Quels critères définissent un 'zona disséminé' justifiant l'application de précautions d'hygiène complémentaires de type 'Air' et 'Contact' en milieu hospitalier ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Une éruption cutanée vésiculeuse touchant au moins 3 dermatomes non contigus.",
          "B. L'apparition de vésiculation en dehors du dermatome initialement atteint chez un sujet immunodéprimé.",
          "C. La présence d'atteintes multiviscérales (encéphalite, pneumopathie, hépatite à VZV).",
          "D. L'association systématique d'une conjonctivite purulente bilatérale.",
          "E. Un zona ophtalmique unilatéral chez un patient immunocompétent."
        ],
        correct: [0, 1, 2],
        type: "multiple",
        explanation: "Le zona disséminé correspond à une diffusion hématogène du virus chez un patient (souvent immunodéprimé), touchant plusieurs dermatomes ou organes. Comme le virus est présent dans les lésions et peut être transmis par voie aérienne dans ces formes disséminées, l'isolement impose des précautions complémentaires de type **Air** et **Contact** (contrairement au zona localisé de l'immunocompétent qui ne nécessite que des précautions standard ou contact si les lésions ne sont pas couvertes)."
      }
    ]
  },
  {
    id: "rage",
    title: "Rage",
    description: "Zoonose mortelle. Conduite à tenir après exposition, prophylaxie post-exposition (PEP) et programme national algérien.",
    questions: [
      {
        id: "rage_1",
        text: "Un jeune homme se présente aux urgences d'un hôpital algérien après avoir été mordu profondément au niveau de la main droite par un chien errant. Quelle est la première mesure locale indispensable à réaliser immédiatement ?",
        options: [
          "A. Suturer immédiatement la plaie avec du fil monofilament pour limiter le saignement.",
          "B. Nettoyer abondamment la plaie à l'eau et au savon (ou détergent) pendant au moins 15 minutes, puis rincer et appliquer un antiseptique.",
          "C. Appliquer une pommade antibiotique et bander hermétiquement la plaie.",
          "D. Pratiquer une excision chirurgicale large de la zone mordue sous anesthésie générale.",
          "E. Injecter directement des immunoglobulines antirabiques dans la plaie sans lavage préalable."
        ],
        correct: [1],
        type: "single",
        explanation: "Le **lavage immédiat et abondant de la plaie à l'eau et au savon pendant 15 minutes** est la mesure physique la plus efficace pour éliminer mécaniquement le virus de la rage présent dans la salive de l'animal. La suture immédiate est fortement déconseillée (elle peut enfouir le virus et favoriser la colonisation nerveuse), sauf nécessité hémostatique ou esthétique majeure (visage), et après infiltration d'immunoglobulines."
      },
      {
        id: "rage_2",
        text: "Selon les directives de l'OMS et le Programme National Algérien de Lutte contre la Rage, dans quel(s) cas de morsure par un animal suspect de rage la sérothérapie antirabique (par immunoglobulines) est-elle impérativement indiquée en plus de la vaccination ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Catégorie I : Simple contact ou alimentation de l'animal, léchage sur peau intacte.",
          "B. Catégorie II : Grattage mineur, écorchure sans saignement, léchage sur peau lésée.",
          "C. Catégorie III : Morsures ou griffures uniques ou multiples ayant traversé le derme (avec saignement).",
          "D. Léchage sur muqueuse ou peau non intacte par un animal suspect (Catégorie III).",
          "E. Exposition à des chauves-souris (Catégorie III)."
        ],
        correct: [2, 3, 4],
        type: "multiple",
        explanation: "La sérothérapie antirabique (injection d'immunoglobulines spécifiquement autour de la plaie pour neutraliser le virus localement) est réservée aux expositions de **catégorie III** : morsures/griffures transcutanées avec saignement, léchage de muqueuses ou contact avec des chauves-souris. Les catégories I ne nécessitent aucun traitement, et la catégorie II ne nécessite que le vaccin."
      },
      {
        id: "rage_3",
        text: "Quelle est la principale voie de progression du virus de la rage dans l'organisme humain, depuis la porte d'entrée (morsure) jusqu'aux manifestations cliniques ?",
        options: [
          "A. Voie hématogène (viremie plasmatique puis passage de la barrière hémato-encéphalique).",
          "B. Voie lymphatique (ganglions régionaux puis canal thoracique et circulation générale).",
          "C. Voie nerveuse centripète via le transport axonal rétrograde dans les nerfs périphériques.",
          "D. Voie ascendante par diffusion directe à travers le tissu sous-cutané et les fascias musculo-squelettiques.",
          "E. Voie respiratoire par inhalation des sécrétions salivaires de l'animal."
        ],
        correct: [2],
        type: "single",
        explanation: "Le virus rabique est neurotrope. Après réplication locale dans les cellules musculaires, il pénètre dans les terminaisons nerveuses motrices ou sensitives et progresse de façon **centripète** par **transport axonal rétrograde** (à une vitesse d'environ 50 à 100 mm par jour) le long des nerfs périphériques jusqu'à la moelle épinière puis le cerveau."
      },
      {
        id: "rage_4",
        text: "Un chien domestique vacciné a mordu un enfant à Alger. Le chien est vivant, ne présente aucun signe clinique anormal et son propriétaire est identifié. Quelle est la conduite à tenir légale vis-à-vis de l'animal ?",
        options: [
          "A. L'euthanasier immédiatement pour analyser son cerveau à l'Institut Pasteur d'Algérie (IPA).",
          "B. Le placer en observation vétérinaire obligatoire pendant 14 jours (examens aux jours J0, J7 et J14).",
          "C. Le revacciner immédiatement contre la rage en double dose.",
          "D. Isoler le chien à domicile sans aucun contrôle vétérinaire.",
          "E. L'euthanasier uniquement si l'enfant développe des symptômes de rage."
        ],
        correct: [1],
        type: "single",
        explanation: "La législation algérienne et sanitaire impose de **mettre en observation tout animal mordeur identifié pendant 14 jours** (3 examens par un vétérinaire officiel à J0, J7 et J14). Pendant cette période, l'animal ne doit pas être vacciné ni euthanasié. S'il reste sain au terme des 14 jours, cela garantit qu'il ne transmettait pas le virus au moment de la morsure, et le traitement prophylactique de la victime peut être interrompu."
      },
      {
        id: "rage_5",
        text: "Quels signes cliniques caractérisent la phase d'état de la rage humaine dans sa forme 'furieuse' classique ? (Sélectionnez les réponses exactes)",
        options: [
          "A. L'hydrophobie (spasmes laryngés douloureux déclenchés par la vue ou la tentative de boire de l'eau).",
          "B. L'aérophobie (spasmes déclenchés par un courant d'air sur le visage).",
          "C. Une alternance d'épisodes d'excitation psychomotrice (agitation, fureur, hallucinations) et de phases de calme.",
          "D. Une paralysie flasque ascendante débutant aux membres inférieurs (syndrome de Guillain-Barré like).",
          "E. Une hyper-salivation ('écume aux lèvres') par dysautonomie et impossibilité de déglutir."
        ],
        correct: [0, 1, 2, 4],
        type: "multiple",
        explanation: "La rage furieuse (80% des cas) se caractérise par l'hydrophobie et l'aérophobie pathognomoniques, une hyperexcitabilité avec hallucinations et une dysautonomie majeure (hyper-salivation, sueurs). La paralysie flasque ascendante caractérise la forme 'paralytique' (ou rage tranquille, 20% des cas), souvent de diagnostic difficile."
      },
      {
        id: "rage_6",
        text: "Une personne présente une griffure cutanée superficielle sur le bras sans saignement induite par un chat errant qui a fui immédiatement. Selon la classification de l'OMS, à quelle catégorie d'exposition cela correspond-il et quelle est la prophylaxie recommandée ?",
        options: [
          "A. Catégorie I ; simple nettoyage local de la plaie, pas de vaccin.",
          "B. Catégorie II ; nettoyage immédiat de la plaie et vaccination antirabique immédiate.",
          "C. Catégorie II ; sérothérapie antirabique par immunoglobulines injectées localement uniquement.",
          "D. Catégorie III ; nettoyage de la plaie, injection d'immunoglobulines et vaccination immédiate.",
          "E. Catégorie III ; isolement du patient en chambre insonorisée."
        ],
        correct: [1],
        type: "single",
        explanation: "Les écorchures ou griffures mineures sans saignement induites par un animal suspect correspondent à une **exposition de catégorie II**. La conduite recommandée impose un nettoyage immédiat de la zone et une **vaccination antirabique rapide**. Les immunoglobulines (sérothérapie) ne sont indiquées que pour les expositions de catégorie III (morsures profondes avec saignement, léchage sur peau lésée ou muqueuses)."
      },
      {
        id: "rage_7",
        text: "Concernant les caractéristiques des vaccins antirabiques modernes à usage humain et leur mode d'administration, quelles sont les affirmations exactes ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Ce sont des vaccins inactivés préparés sur culture cellulaire ou sur œufs embryonnés.",
          "B. Ils doivent être injectés par voie intramusculaire stricte dans le muscle deltoïde (chez l'adulte) ou dans la face antéro-latérale de la cuisse (chez le nourrisson).",
          "C. L'injection dans la région fessière est recommandée car elle offre un espace musculaire plus grand.",
          "D. L'injection fessière est formellement contre-indiquée car le tissu adipeux diminue l'immunogénicité du vaccin.",
          "E. Le protocole de vaccination post-exposition classique (Essen) comporte 5 injections aux jours J0, J3, J7, J14 et J28."
        ],
        correct: [0, 1, 3, 4],
        type: "multiple",
        explanation: "Les vaccins modernes sont très sûrs et efficaces. Le deltoïde est le site exclusif d'injection chez l'adulte. La fesse ne doit **jamais** être utilisée en raison du risque d'injection dans la graisse fessière qui réduit considérablement la réponse immunitaire protectrice. Le protocole Essen standard comporte 5 doses (J0, J3, J7, J14, J28)."
      },
      {
        id: "rage_8",
        text: "Quels facteurs physiopathologiques ou anatomiques influencent la durée de la période d'incubation de la rage chez l'être humain ?",
        options: [
          "A. La distance anatomique entre le site de la morsure et le système nerveux central (encéphale).",
          "B. La richesse de l'innervation de la zone mordue (morsure très douloureuse).",
          "C. L'inoculum viral (quantité de virus présent dans la salive de l'animal).",
          "D. Le groupe sanguin du patient exposé.",
          "E. La présence de vêtements épais ayant essuyé les dents de l'animal lors de la morsure."
        ],
        correct: [0, 1, 2, 4],
        type: "multiple",
        explanation: "L'incubation de la rage (généralement de 20 à 90 jours, parfois de quelques jours à plusieurs années) dépend de la vitesse de migration neuronale du virus. Une morsure à la tête ou au visage (très innervée et proche du cerveau) a une incubation beaucoup plus courte qu'une morsure au pied. L'épaisseur des vêtements réduit l'inoculum. Le groupe sanguin n'a aucune influence sur la rage."
      },
      {
        id: "rage_9",
        text: "Dans le contexte épidémiologique de l'Algérie, quel est le principal réservoir animal responsable de la transmission de la rage à l'homme ?",
        options: [
          "A. La chauve-souris frugivore.",
          "B. Le renard roux.",
          "C. Le chien (errant ou domestique non vacciné).",
          "D. Le rat d'égout.",
          "E. Le singe magot des forêts de Kabylie."
        ],
        correct: [2],
        type: "single",
        explanation: "Bien que la rage puisse toucher tous les mammifères à sang chaud, le **chien** (errant ou de compagnie non vacciné) reste le principal vecteur et réservoir de la rage urbaine en Algérie, représentant plus de 90% des cas de transmission humaine. C'est la cible prioritaire des campagnes de vaccination de masse du Programme National de Lutte."
      },
      {
        id: "rage_10",
        text: "Quelles caractéristiques cliniques de la 'rage paralytique' (ou rage tranquille) la distinguent de la forme furieuse classique ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Elle représente environ 20% des cas de rage humaine.",
          "B. Elle se manifeste par une paralysie flasque ascendante progressive débutant près du site de morsure, ressemblant au syndrome de Guillain-Barré.",
          "C. L'hydrophobie et l'aérophobie y sont absentes ou très discrètes.",
          "D. L'évolution se fait vers une guérison spontanée sans séquelles en 3 semaines dans la moitié des cas.",
          "E. La mort survient par paralysie des muscles respiratoires et défaillance cardiaque."
        ],
        correct: [0, 1, 2, 4],
        type: "multiple",
        explanation: "La rage paralytique a un diagnostic difficile car elle mime d'autres neuropathies (comme Guillain-Barré). L'hydrophobie (spasmes à la déglutition) est typiquement absente. L'évolution est **toujours mortelle** à 100% une fois les premiers symptômes déclarés, comme pour toutes les formes cliniques de la rage."
      }
    ]
  },
  {
    id: "meningites",
    title: "Méningites à Liquide Clair",
    description: "Diagnostic étiologique d'une méningite lymphocytaire ou purulente décapitée. Tuberculose, Listeria et virus.",
    questions: [
      {
        id: "men_1",
        text: "Un homme de 45 ans, éleveur de bétail en Algérie, est hospitalisé pour un syndrome méningé fébrile d'installation progressive (céphalées, vomissements, photophobie) évoluant depuis 10 jours. La ponction lombaire montre : LCR clair, 180 éléments/mm3 (85% de lymphocytes), protéinorachie à 1,8 g/L, glycorachie à 0,35 g/L (glycémie concomitante à 1,0 g/L). Quel diagnostic étiologique doit être suspecté en premier lieu ?",
        options: [
          "A. Méningite virale à Entérovirus.",
          "B. Méningite bactérienne à Neisseria meningitidis.",
          "C. Méningite tuberculeuse (due à Mycobacterium tuberculosis).",
          "D. Neurobrucellose.",
          "E. Méningite à Listeria monocytogenes."
        ],
        correct: [2],
        type: "single",
        explanation: "Le profil du LCR montre une méningite lymphocytaire **hypoglycorachique** (glycorachie / glycémie < 0,5 - ici 0,35) et hyperprotéinorachique marquée. Le début subaigu (10 jours) oriente fortement vers la **méningite tuberculeuse**, fréquente en Algérie. Les méningites virales sont typiquement normoglycorachiques. La neurobrucellose est une alternative possible chez un éleveur mais la tuberculose reste la priorité épidémiologique devant ce tableau."
      },
      {
        id: "men_2",
        text: "Une femme enceinte de 26 semaines d'aménorrhée présente un syndrome pseudo-grippal fébrile à 39°C. Devant la survenue secondaire de céphalées et d'une raideur de nuque, une PL est réalisée. Le LCR est clair avec une formule panachée (50% polynucléaires, 50% lymphocytes) et une hypoglycorachie modérée. Quelle bactérie suspectez-vous et quel traitement devez-vous administrer sans tarder ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Listeria monocytogenes.",
          "B. Streptococcus agalactiae (Streptocoque B).",
          "C. Amoxicilline intraveineuse (200 mg/kg/jour) associée à la Gentamicine (3 à 5 mg/kg/jour).",
          "D. Céftriaxone (100 mg/kg/jour) en monothérapie.",
          "E. Vancomycine IV associée à la Ciprofloxacine."
        ],
        correct: [0, 2],
        type: "multiple",
        explanation: "Chez la femme enceinte, les personnes âgées ou immunodéprimées, toute méningite à liquide clair ou panachée doit faire suspecter une **listériose neuroméningée** (Listeria monocytogenes). C'est un bacille Gram positif résistant naturellement aux céphalosporines (donc la Ceftriaxone est inefficace !). Le traitement de référence est l'**Amoxicilline à forte dose** combinée à la **Gentamicine** (synergie bactériostatique/bactéricide)."
      },
      {
        id: "men_3",
        text: "Quelle est la principale caractéristique biochimique du liquide céphalo-rachidien permettant de différencier avec une forte probabilité une méningite virale d'une méningite bactérienne ou tuberculeuse ?",
        options: [
          "A. Le taux de protéines (protéinorachie) qui est toujours normal dans les méningites virales.",
          "B. Le taux de glucose (glycorachie) qui reste normal dans les méningites virales, alors qu'il est effondré (hypoglycorachie) dans les méningites bactériennes, tuberculeuses ou listériennes.",
          "C. Le taux de chlorure (chlorurorachie) uniquement.",
          "D. L'aspect macroscopique qui est trouble uniquement dans la tuberculose.",
          "E. Le pH du LCR."
        ],
        correct: [1],
        type: "single",
        explanation: "La **normoglycorachie** est la règle dans les méningites virales (le virus ne consomme pas le glucose). À l'inverse, l'**hypoglycorachie** (rapport glycorachie/glycémie < 0,5) est un signe d'alerte majeur témoignant d'une étiologie bactérienne (consommation par les bactéries et les polynucléaires altérés), tuberculeuse ou fongique."
      },
      {
        id: "men_4",
        text: "Concernant la méningite tuberculeuse en Algérie, quelles propositions sont correctes ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Le diagnostic repose sur la mise en évidence du bacille de Koch (BK) par examen direct du LCR, qui est positif dans plus de 90% des cas d'emblée.",
          "B. Les tests moléculaires rapides (GeneXpert MTB/RIF) sur le LCR ont une excellente spécificité et permettent un diagnostic rapide.",
          "C. Le traitement repose sur la quadrithérapie antituberculeuse (Rifampicine, Isoniazide, Pyrazinamide, Éthambutol) associée à une corticothérapie systémique.",
          "D. La paralysie du nerf abducens (VI) ou du nerf oculomoteur (III) est une complication fréquente liée à l'infiltrat inflammatoire de la base du crâne.",
          "E. La durée totale du traitement antibiotique est de 6 mois, comme pour la tuberculose pulmonaire simple."
        ],
        correct: [1, 2, 3],
        type: "multiple",
        explanation: "L'examen direct du LCR pour le BK est peu sensible (<30% de positivité) en raison de la nature paucibacillaire de la méningite. Le GeneXpert est très utile pour un diagnostic rapide. Le traitement standard associe la quadrithérapie à une corticothérapie adjuvante (qui diminue la mortalité et les séquelles en réduisant l'inflammation méningée basilaire). L'infiltrat de la base explique les paralysies des paires crâniennes (III, VI). La durée du traitement est plus longue que la forme pulmonaire, s'étendant sur **9 à 12 mois**."
      },
      {
        id: "men_5",
        text: "Quelle est la conduite à tenir immédiate en cas de suspicion clinique forte de méningite aiguë chez un adulte aux urgences ?",
        options: [
          "A. Réaliser systématiquement un scanner cérébral avant toute ponction lombaire.",
          "B. Pratiquer des hémocultures, réaliser immédiatement une ponction lombaire (sauf contre-indications), puis débuter une antibiothérapie adaptée en urgence.",
          "C. Administrer des antibiotiques oraux et revoir le patient 48h plus tard en consultation.",
          "D. Effectuer une IRM cérébrale fonctionnelle en priorité.",
          "E. Mettre en route une corticothérapie en monothérapie pendant 7 jours sans faire de ponction lombaire."
        ],
        correct: [1],
        type: "single",
        explanation: "La méningite bactérienne est une urgence vitale. Il faut réaliser la ponction lombaire (PL) et des hémocultures immédiatement à l'admission, puis injecter l'antibiothérapie IV sans aucun délai. Le scanner cérébral préalable n'est requis qu'en présence de signes neurologiques de focalisation clinique, de coma profond, de crises convulsives ou de suspicion d'engagement cérébral."
      },
      {
        id: "men_6",
        text: "Quels signes cliniques ou anomalies biologiques constituent des contre-indications formelles à la réalisation immédiate d'une ponction lombaire, imposant une imagerie cérébrale ou une correction préalable ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Un déficit moteur focalisé (ex. hémiplégie) évocateur d'un processus expansif cérébral.",
          "B. Une instabilité hémodynamique majeure (choc septique non stabilisé).",
          "C. Un syndrome méningé fébrile isolé avec raideur de nuque sans déficit.",
          "D. Un trouble majeur de la crase sanguine (plaquettes < 50 000/mm3 ou traitement anticoagulant actif à dose efficace).",
          "E. Des convulsions persistantes (état de mal convulsif)."
        ],
        correct: [0, 1, 3, 4],
        type: "multiple",
        explanation: "Un déficit focalisé, des convulsions prolongées ou un coma profond font craindre un engagement cérébral en cas de PL, imposant un scanner au préalable. Un choc non contrôlé contre-indique temporairement le geste en raison de la mobilisation. Les troubles sévères de la coagulation risquent d'entraîner un hématome épidural compressif. Une simple raideur de nuque fébrile isolée est au contraire une indication absolue à faire la PL immédiatement."
      },
      {
        id: "men_7",
        text: "Une suspicion de neurobrucellose est évoquée devant une méningite lymphocytaire d'allure subaiguë chez un agriculteur consommant du lait cru de chèvre en Algérie. Quel test biologique dans le LCR permet d'étayer ce diagnostic ?",
        options: [
          "A. La mise en évidence de bacilles acido-alcoolo-résistants (BAAR) à la coloration de Ziehl-Neelsen.",
          "B. Le test d'agglutination de Wright (ou sérologie de Wright spécifique de Brucella dans le LCR).",
          "C. La PCR Enterovirus dans le liquide céphalo-rachidien.",
          "D. Le dosage de l'acide lactique supérieur à 10 mmol/L.",
          "E. La recherche de cryptocoques à l'encre de Chine."
        ],
        correct: [1],
        type: "single",
        explanation: "La neurobrucellose est une cause classique de méningite à liquide clair (lymphocytaire) subaiguë ou chronique dans les pays endémiques comme l'Algérie. Le diagnostic est biologique, reposant sur la sérologie (mise en évidence d'anticorps spécifiques anti-Brucella dans le sang et le LCR par la réaction de **Wright** ou immunofluoréscence)."
      },
      {
        id: "men_8",
        text: "Concernant l'utilisation de la corticothérapie adjuvante (Dexaméthasone) dans les méningites bactériennes aiguës, quelles propositions sont correctes ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Elle permet de diminuer la réponse inflammatoire méningée et de réduire les séquelles auditives et neurologiques.",
          "B. Elle est recommandée principalement dans les méningites à Streptococcus pneumoniae (pneumocoque) et Neisseria meningitidis (méningocoque).",
          "C. La première dose de Dexaméthasone doit être administrée avant ou en même temps que la première injection d'antibiotique.",
          "D. Elle doit être poursuivie pendant 3 mois après la sortie de l'hôpital.",
          "E. Elle est formellement contre-indiquée chez les enfants."
        ],
        correct: [0, 1, 2],
        type: "multiple",
        explanation: "La corticothérapie (Dexaméthasone IV, 10 mg chez l'adulte toutes les 6h pendant 4 jours) réduit l'œdème cérébral et la perte d'audition causés par la lyse bactérienne rapide induite par les antibiotiques. Pour être efficace, elle doit impérativement être injectée **avant ou avec** l'antibiotique. Elle n'est pas poursuivie au long cours (seulement 4 jours)."
      },
      {
        id: "men_9",
        text: "Une jeune patiente présente des épisodes récurrents de méningite à liquide clair bénigne, survenant à quelques mois d'intervalle, spontanément résolutifs, associés à des poussées d'herpès génital. Quel agent viral est le principal suspect ?",
        options: [
          "A. Le virus de la rage.",
          "B. Le virus herpès simplex de type 2 (HSV-2).",
          "C. Le cytomégalovirus (CMV).",
          "D. L'entérovirus 71.",
          "E. Le virus de la rubéole."
        ],
        correct: [1],
        type: "single",
        explanation: "La méningite récurrente bénigne (anciennement méningite de Mollaret) est le plus souvent liée à une infection récurrente par **HSV-2** (herpès génital). Contrairement à l'encéphalite herpétique due à HSV-1 qui est grave et destructrice, la méningite à HSV-2 est généralement de pronostic excellent et spontanément résolutive."
      },
      {
        id: "men_10",
        text: "Quelles complications aiguës redoute-t-on lors de la phase initiale d'une méningite purulente ou décapitée ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Un œdème cérébral sévère avec risque d'engagement temporal ou amygdalien.",
          "B. Une thrombophlébite cérébrale (occlusion d'un sinus veineux dur-mérien).",
          "C. Un choc septique secondaire à une bactériémie généralisée (ex. purpura fulminans).",
          "D. Une perte immédiate de l'audition par labyrinthe suppurée (surtout avec le pneumocoque).",
          "E. Une cirrhose hépatique aiguë."
        ],
        correct: [0, 1, 2, 3],
        type: "multiple",
        explanation: "Les complications aiguës neurologiques (œdème, hypertension intracrânienne, thrombophlébite veineuse) et infectieuses/systémiques (purpura fulminans méningococcique, sepsis, surdité acquise) sont des menaces immédiates justifiant une surveillance étroite en soins intensifs au début du traitement."
      }
    ]
  },
  {
    id: "tetanos",
    title: "Tétanos",
    description: "Infection à Clostridium tetani. Physiopathologie de la toxine, signes cliniques (trismus), prise en charge et prophylaxie.",
    questions: [
      {
        id: "tet_1",
        text: "Quelle est la cible cellulaire principale et le mécanisme d'action de la tétanospasmine, la neurotoxine sécrétée par Clostridium tetani ?",
        options: [
          "A. Blocage des récepteurs nicotiniques à la jonction neuromusculaire (paralysie flasque).",
          "B. Inhibition de la libération des neurotransmetteurs inhibiteurs (GABA et glycine) au niveau des synapses des interneurones spinaux.",
          "C. Destruction directe des gaines de myéline des fibres nerveuses motrices.",
          "D. Activation permanente des canaux sodiques voltage-dépendants des motoneurones.",
          "E. Inhibition de la synthèse d'acétylcholine dans le neurone pré-synaptique."
        ],
        correct: [1],
        type: "single",
        explanation: "La tétanospasmine pénètre dans les motoneurones et migre par transport axonal rétrograde jusqu'à la moelle épinière. Elle clive la synaptobrévine, empêchant la libération de **GABA et de glycine** (neurotransmetteurs inhibiteurs). La perte de l'inhibition des motoneurones entraîne une hyperactivité motrice continue, responsable des contractures musculaires et des spasmes réflexes caractéristiques."
      },
      {
        id: "tet_2",
        text: "Quels signes cliniques caractérisent typiquement la phase de début et d'état du tétanos généralisé ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Le trismus (contracture invincible, bilatérale et indolore des muscles masséters empêchant l'ouverture de la bouche).",
          "B. Le 'faciès sardonique' provoqué par la contracture des muscles peauciers du visage.",
          "C. L'opisthotonos (contracture généralisée des muscles extenseurs du tronc, dessinant une arche).",
          "D. Des signes de dysautonomie (hypertension instable, tachycardie, sueurs profuses) en phase d'état.",
          "E. Une anesthésie totale cutanée localisée autour de la plaie infectée."
        ],
        correct: [0, 1, 2, 3],
        type: "multiple",
        explanation: "Le trismus est le signe inaugural classique du tétanos (indolore, permanent, invincible). Il s'étend ensuite aux muscles du visage (rire sardonique) puis au tronc et aux membres (opisthotonos en hyperextension). Les troubles dysautonomiques (tachycardie, poussées hypertensives) sont fréquents et graves en réanimation. Il n'y a pas d'atteinte sensitive (donc pas d'anesthésie)."
      },
      {
        id: "tet_3",
        text: "Devant un patient présentant un tétanos généralisé déclaré suite à une blessure cutanée négligée, quelles mesures thérapeutiques doivent être appliquées d'urgence en milieu de réanimation ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Parage chirurgical large et nettoyage de la plaie suspecte pour éliminer les spores et stopper la production de toxine.",
          "B. Administration d'immunoglobulines humaines antitétaniques (sérothérapie) pour neutraliser la toxine circulante non encore fixée.",
          "C. Antibiothérapie par Métronidazole (de préférence) ou Pénicilline G pour éradiquer Clostridium tetani.",
          "D. Injection immédiate d'une forte dose de vaccin antitétanique pour stimuler l'immunité active (le tétanos maladie n'est pas immunisant).",
          "E. Isolement du patient dans une chambre calme, sombre et insonorisée pour éviter de déclencher des spasmes par les stimuli sensoriels."
        ],
        correct: [0, 1, 2, 3, 4],
        type: "multiple",
        explanation: "Toutes ces mesures sont indispensables. Le parage de la porte d'entrée élimine le foyer anaérobie. Les immunoglobulines neutralisent la toxine circulante (mais n'ont pas d'effet sur la toxine déjà fixée). Le Métronidazole est l'antibiotique de choix. Le tétanos clinique n'est **pas immunisant** (la quantité de toxine intégrée est insuffisante pour induire une réponse anticorps), il faut donc vacciner le patient. Le contrôle environnemental (bruit, lumière) évite de déclencher des spasmes mortels."
      },
      {
        id: "tet_4",
        text: "Selon le calendrier vaccinal national en Algérie (PEV révisé), à quels âges sont administrées les doses de vaccin contenant l'anatoxine tétanique chez l'enfant en primo-vaccination ?",
        options: [
          "A. À la naissance, 1 mois et 2 mois.",
          "B. À 2 mois, 4 mois et 12 mois.",
          "C. À 2 mois, 3 mois et 4 mois (vaccin pentavalent) avec un rappel à 11 mois.",
          "D. À 3 mois, 6 mois et 18 mois.",
          "E. Uniquement à l'entrée scolaire (6 ans)."
        ],
        correct: [2],
        type: "single",
        explanation: "Le Programme Élargi de Vaccination (PEV) algérien prévoit la primo-vaccination contre le tétanos (associée à la diphtérie, coqueluche, hépatite B et Haemophilus influenzae b dans le vaccin pentavalent) à l'âge de **2 mois, 3 mois et 4 mois**, avec un rappel à **11 mois** (DTCoqHB-Hib) puis des rappels scolaires à 6 ans et 11-12 ans."
      },
      {
        id: "tet_5",
        text: "Comment est confirmé le diagnostic étiologique du tétanos chez un patient hospitalisé ?",
        options: [
          "A. Par la mise en évidence d'anticorps antitétaniques spécifiques dans le sérum par technique ELISA.",
          "B. Par une PCR Clostridium tetani positive dans le liquide céphalo-rachidien.",
          "C. Le diagnostic est strictement CLINIQUE ; aucun examen biologique ou bactériologique ne permet d'exclure ou de confirmer le diagnostic de certitude.",
          "D. Par l'isolement obligatoire de la bactérie dans les hémocultures.",
          "E. Par l'observation directe de la toxine dans les urines."
        ],
        correct: [2],
        type: "single",
        explanation: "Le tétanos est un **diagnostic purement clinique**. La bactérie *Clostridium tetani* reste localisée au point d'entrée et ne passe pas dans le sang (hémocultures négatives). L'isolement du bacille à partir du prélèvement de la plaie n'est positif que dans moins de 30% des cas et ne suffit pas à affirmer la maladie (simple colonisation possible). La présence d'anticorps dans le sang élimine en fait le diagnostic car le tétanos n'apparaît que chez des sujets non immunisés."
      },
      {
        id: "tet_6",
        text: "Concernant le score pronostique de Dakar utilisé pour évaluer la gravité du tétanos généralisé, quels critères parmi les suivants font monter le score ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Une période d'incubation courte (inférieure à 7 jours).",
          "B. Une période d'invasion courte (inférieure à 48 heures).",
          "C. La présence de spasmes paroxystiques répétés.",
          "D. Un âge inférieur à 2 ans ou supérieur à 60 ans.",
          "E. L'absence totale de porte d'entrée cutanée retrouvée."
        ],
        correct: [0, 1, 2, 3],
        type: "multiple",
        explanation: "Le score de Dakar comporte 6 critères cotés de 0 ou 1 : Incubation < 7j, Invasion < 48h, porte d'entrée ombilicale/utérine/chirurgicale, présence de spasmes, fréquence cardiaque élevée (>120/min chez l'adulte), température élevée (>38.5°C). Un score élevé (5-6) signe un tétanos de pronostic très sombre."
      },
      {
        id: "tet_7",
        text: "Quelle est la cause principale du tétanos néonatal, forme grave touchant les nouveau-nés dans les pays en développement ?",
        options: [
          "A. La transmission transplacentaire de la toxine en fin de grossesse par une mère infectée.",
          "B. La section du cordon ombilical ou le soin du moignon avec des instruments ou substances souillées (ex. terre, bouse, henné de mauvaise qualité) chez un nouveau-né dont la mère n'est pas immunisée.",
          "C. Une infection par le lait maternel cru contaminé par des spores.",
          "D. Une réaction anormale du nouveau-né au vaccin BCG à la naissance.",
          "E. Une piqûre d'insecte dans les premières heures de vie."
        ],
        correct: [1],
        type: "single",
        explanation: "Le tétanos néonatal survient suite à un manque d'asepsie lors de l'accouchement (section ou pansement du cordon avec des matériaux contaminés par des spores telluriques de Clostridium). Il ne survient **que si la mère n'est pas vaccinée** (car une mère immunisée transmet ses anticorps IgG protecteurs à travers le placenta, immunisant passivement le fœtus)."
      },
      {
        id: "tet_8",
        text: "Un adulte de 45 ans se présente pour une plaie profonde souillée de terre au niveau du pied. Son dernier rappel de vaccin antitétanique remonte à 15 ans. Quelle conduite devez-vous adopter vis-à-vis du risque de tétanos ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Nettoyer et parer soigneusement la plaie.",
          "B. Injecter immédiatement une dose de vaccin contenant l'anatoxine tétanique (dT ou vaccin combiné).",
          "C. Injecter en un site différent 250 UI d'immunoglobulines humaines antitétaniques (sérothérapie).",
          "D. Ne rien faire sur le plan vaccinal car l'immunité dure toute la vie après la primo-vaccination.",
          "E. Prescrire une antibiothérapie par métronidazole ou pénicilline."
        ],
        correct: [0, 1, 2, 4],
        type: "multiple",
        explanation: "Pour une plaie majeure/souillée chez un patient dont le dernier rappel remonte à plus de 5-10 ans (ici 15 ans), il y a indication à réaliser à la fois un rappel de **vaccin** (pour stimuler la mémoire immunitaire) et une **sérothérapie** (250 UI d'immunoglobulines humaines) pour une protection immédiate. Le nettoyage et l'antibiothérapie réduisent la pullulation anaérobie."
      },
      {
        id: "tet_9",
        text: "Dans la prise en charge symptomatique du tétanos grave en réanimation, comment traite-t-on les spasmes musculaires paroxystiques sévères pouvant compromettre la ventilation ?",
        options: [
          "A. Par l'administration de fortes doses d'aspirine par voie intraveineuse.",
          "B. Par des injections répétées de corticoïdes.",
          "C. Par l'utilisation de sédatifs et myorelaxants (principalement des benzodiazépines comme le Diazépam en perfusion continue), associés si besoin à des curares et une ventilation mécanique.",
          "D. Par une physiothérapie de mobilisation active immédiate.",
          "E. Par l'application de compresses froides sur les membres contractés."
        ],
        correct: [2],
        type: "single",
        explanation: "Les spasmes musculaires intenses peuvent entraîner une asphyxie par spasme laryngé ou contracture des muscles respiratoires. Le traitement repose sur une sédation lourde (Diazépam/Valium à forte dose) et la curarisation avec ventilation artificielle invasive prolongée en réanimation dans un environnement calme sans stimulations."
      },
      {
        id: "tet_10",
        text: "Quelles manifestations physiopathologiques caractérisent le syndrome de dysautonomie cardiovasculaire (ou autonomie végétative) au cours du tétanos aigu grave ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Une alternance inexpliquée d'hypertension artérielle sévère et d'hypotension brutale.",
          "B. Des accès de tachycardie extrême suivis de bradycardie sinusale.",
          "C. Une hyperthermie élevée sans foyer infectieux surajouté.",
          "D. Des sueurs profuses d'origine centrale.",
          "E. Une paralysie complète de la sécrétion d'adrénaline."
        ],
        correct: [0, 1, 2, 3],
        type: "multiple",
        explanation: "L'instabilité autonome (dysautonomie) survient en phase d'état des formes graves (liée à la perte d'inhibition sympathique par la toxine). Elle se manifeste par une labilité hémodynamique (oscillations tensionnelles et de fréquence cardiaque), des sueurs et des pics thermiques. C'est une cause majeure de mortalité en réanimation par arrêt cardiaque ou collapsus."
      }
    ]
  },
  {
    id: "rubeole",
    title: "Rubéole",
    description: "Virus de la rubéole, diagnostic clinique et sérologique. Syndrome de rubéole congénitale (SRC) et prévention.",
    questions: [
      {
        id: "rub_1",
        text: "Quelles sont les manifestations cliniques classiques de la rubéole post-natale bénigne chez l'enfant ou le jeune adulte ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Une fièvre modérée contemporaine d'une éruption maculopapuleuse rosée, débutant au visage et s'étendant rapidement au tronc.",
          "B. Des polyadénopathies suboccipitales, rétro-auriculaires et cervicales postérieures, souvent sensibles à la palpation.",
          "C. Des arthralgies ou arthrites transitoires, touchant préférentiellement les jeunes femmes.",
          "D. Des taches de Koplik sur la muqueuse buccale.",
          "E. Une toux quinteuse avec sifflement expiratoire."
        ],
        correct: [0, 1, 2],
        type: "multiple",
        explanation: "La rubéole post-natale associe une éruption morbiliforme ou scarlatiniforme fugace, des adénopathies caractéristiques (rétro-auriculaires et sous-occipitales) et fréquemment des arthralgies chez les femmes. Le signe de Koplik est pathognomonique de la **rougeole** (et non de la rubéole)."
      },
      {
        id: "rub_2",
        text: "Quel est le risque principal d'une infection rubéoleuse contractée par une femme enceinte non immunisée au cours du premier trimestre de grossesse (avant 12 semaines d'aménorrhée) ?",
        options: [
          "A. Aucun risque, le virus ne traverse pas le placenta avant le 2e trimestre.",
          "B. Un risque majeur de Syndrome de Rubéole Congénitale (SRC) avec malformations graves (triade de Gregg : cataracte, surdité, cardiopathie congénitale).",
          "C. Un accouchement prématuré sans aucune anomalie morphologique du fœtus.",
          "D. Une macrosomie fœtale avec hydramnios.",
          "E. Une hépatite néonatale isolée spontanément résolutive."
        ],
        correct: [1],
        type: "single",
        explanation: "Le risque tératogène du virus de la rubéole est maximal au 1er trimestre (>90% de transmission et de malformations graves avant 11 SA). Le syndrome de rubéole congénitale associe des anomalies oculaires (cataracte, microphtalmie), auditives (surdité de perception) et cardiaques (persistance du canal artériel, sténose de l'artère pulmonaire), formant la classique **triade de Gregg**, ainsi que des retards de croissance et des atteintes neurologiques."
      },
      {
        id: "rub_3",
        text: "Une femme enceinte de 10 semaines d'aménorrhée consulte car elle a été en contact avec un enfant suspect de rubéole. Une sérologie réalisée immédiatement montre des IgG négatifs et des IgM négatifs. Quelle est l'interprétation et la conduite à tenir ?",
        options: [
          "A. La patiente est immunisée ; aucun contrôle n'est nécessaire.",
          "B. La patiente est en cours d'infection aiguë ; il faut proposer une interruption médicale de grossesse.",
          "C. La patiente est réceptive (non immunisée). Il faut répéter la sérologie (IgG et IgM) 3 semaines plus tard pour rechercher une séroconversion.",
          "D. Administrer immédiatement le vaccin ROR (Rougeole-Oreillons-Rubéole) à la patiente.",
          "E. Lui prescrire un traitement préventif par Aciclovir oral pendant 10 jours."
        ],
        correct: [2],
        type: "single",
        explanation: "L'absence d'IgG et d'IgM prouve que la patiente n'est pas immunisée et n'a pas encore développé d'anticorps suite au contact récent. Pour détecter une éventuelle contamination récente (séroconversion), il faut effectuer un contrôle sérologique **2 à 3 semaines plus tard**. Le vaccin ROR est un vaccin vivant atténué, il est **contre-indiqué** chez la femme enceinte."
      },
      {
        id: "rub_4",
        text: "Concernant la prévention de la rubéole par la vaccination, quelles affirmations sont exactes ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Le vaccin contre la rubéole est un vaccin vivant atténué, généralement combiné sous forme de vaccin ROR (Rougeole-Oreillons-Rubéole).",
          "B. Il est recommandé de vacciner systématiquement les femmes enceintes non immunisées lors de leur première consultation prénatale.",
          "C. Une contraception efficace est conseillée pendant un mois après la vaccination chez une femme en âge de procréer.",
          "D. En Algérie, le vaccin ROR est obligatoire dans le PEV avec une première dose à 11 mois et une seconde dose à 18 mois.",
          "E. En cas de vaccination par inadvertance d'une femme enceinte, celle-ci constitue une indication absolue à une interruption médicale de grossesse (IMG)."
        ],
        correct: [0, 2, 3],
        type: "multiple",
        explanation: "Le vaccin ROR est un vaccin vivant atténué, strictement contre-indiqué pendant la grossesse (risque théorique d'atteinte fœtale, bien qu'aucun cas de SRC n'ait été rapporté après vaccination accidentelle). Une contraception de 1 mois post-vaccinal est recommandée. La vaccination accidentelle en début de grossesse ne justifie pas à elle seule une IMG. En Algérie, le PEV prévoit l'administration du vaccin ROR à **11 mois** et **18 mois**."
      },
      {
        id: "rub_5",
        text: "Une femme enceinte réalise un bilan sérologique systématique au premier trimestre. Le laboratoire rend : IgG positives à 85 UI/mL, IgM négatives. Quelle est l'interprétation clinique correcte ?",
        options: [
          "A. La patiente présente une infection rubéoleuse aiguë en cours ; risque élevé de malformation fœtale.",
          "B. La patiente est immunisée contre la rubéole (infection ancienne ou vaccination). Aucun risque de syndrome de rubéole congénitale.",
          "C. La patiente n'est pas immunisée ; il faut répéter la sérologie tous les mois.",
          "D. Le résultat est ininterprétable ; il faut réaliser une PCR de contrôle sur le sang maternel.",
          "E. La patiente doit recevoir une injection d'immunoglobulines spécifiques de rubéole."
        ],
        correct: [1],
        type: "single",
        explanation: "La présence d'**IgG spécifiques de la rubéole sans IgM** atteste d'une immunité acquise (infection passée ou vaccination antérieure). Cette immunité protège la patiente et son futur bébé de l'infection par le virus pendant la grossesse. Il n'y a plus aucun risque de syndrome de rubéole congénitale pour cette grossesse et aucun contrôle sérologique ultérieur n'est requis."
      },
      {
        id: "rub_6",
        text: "Comment varie le risque de transmission verticale du virus de la rubéole et la gravité des atteintes fœtales au cours de la grossesse ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Le risque de transmission et de malformation grave (tératogène) est maximal lors des 12 premières semaines d'aménorrhée (1er trimestre).",
          "B. Entre 13 et 18 SA (2e trimestre), le risque malformatif diminue mais une surdité isolée congénitale reste possible.",
          "C. Après 20 SA, le risque de malformation congénitale est pratiquement nul, mais une infection fœtale chronique (sans malformations) reste possible.",
          "D. Le risque de passage transplacentaire est le plus bas en fin de grossesse (au 3e trimestre).",
          "E. La rubéole contractée au 3e trimestre ne présente aucun risque infectieux pour le fœtus."
        ],
        correct: [0, 1, 2],
        type: "multiple",
        explanation: "Le risque tératogène (malformatif) décroît rapidement après le 1er trimestre. De la 13e à la 18e semaine d'aménorrhée, le risque de malformations physiques majeures est rare, mais le risque de surdité neurosensorielle persiste. Au-delà de 20 SA, il n'y a plus de risque tératogène, bien que le taux de transmission fœtale remonte en fin de grossesse (sans malformations)."
      },
      {
        id: "rub_7",
        text: "Devant une suspicion d'infection rubéoleuse récente chez une femme enceinte séronégative lors du premier trimestre, quel examen permet d'exclure formellement une primo-infection datant de moins de 3 mois ?",
        options: [
          "A. Le dosage répété de la protéine C-réactive (CRP) plasmatique.",
          "B. Le test d'avidité des anticorps IgG anti-rubéoleux.",
          "C. Une numération formule sanguine montrant l'absence de plasmocytes.",
          "D. Un frottis vaginal à la recherche d'inclusions cellulaires.",
          "E. Le dosage de la procalcitonine."
        ],
        correct: [1],
        type: "single",
        explanation: "Le **test d'avidité des IgG** mesure la force de liaison des anticorps avec l'antigène. Au début d'une infection, l'avidité est faible. Après plusieurs semaines/mois, l'avidité devient élevée. Une **avidité élevée** détectée sur un échantillon du premier trimestre permet d'exclure formellement une primo-infection récente de moins de 12 à 16 semaines, rassurant ainsi sur l'absence d'infection durant la grossesse débutante."
      },
      {
        id: "rub_8",
        text: "Quelles sont les anomalies cliniques classiques constituant le Syndrome de Rubéole Congénitale (SRC) persistant ou tardif chez l'enfant ? (Sélectionnez les réponses exactes)",
        options: [
          "A. Une surdité de perception unilatérale ou bilatérale (souvent la seule anomalie retrouvée).",
          "B. Des atteintes oculaires comme une cataracte unilatérale/bilatérale (opacification du cristallin) ou une microphtalmie.",
          "C. Des cardiopathies congénitales (principalement la persistance du canal artériel ou des sténoses de l'artère pulmonaire).",
          "D. Un retard mental avec microcéphalie.",
          "E. Une hypertrophie musculaire généralisée bénigne."
        ],
        correct: [0, 1, 2, 3],
        type: "multiple",
        explanation: "Le SRC associe des malformations d'organogenèse (oeil, oreille, cœur, cerveau) caractéristiques. La triade de Gregg (cataracte, surdité, persistance du canal artériel) en est la description classique. Ces anomalies provoquent des handicaps sensoriels et moteurs permanents chez l'enfant."
      },
      {
        id: "rub_9",
        text: "Une femme enceinte est testée séronégative pour la rubéole (IgG négatives et IgM négatives) lors de son premier examen prénatal. Quelle est la conduite à tenir recommandée ?",
        options: [
          "A. La vacciner immédiatement avec le vaccin ROR.",
          "B. Réaliser une surveillance sérologique mensuelle (IgG et IgM) jusqu'à 20 semaines d'aménorrhée pour détecter une éventuelle séroconversion.",
          "C. Interdire tout contact avec son conjoint pendant toute la durée de la grossesse.",
          "D. Lui conseiller de consommer de la viande très cuite uniquement.",
          "E. Planifier une césarienne programmée systématique."
        ],
        correct: [1],
        type: "single",
        explanation: "Chez une femme enceinte non immunisée (séronégative), il faut surveiller régulièrement son statut sérologique (idéalement tous les mois jusqu'à 20 SA) afin de diagnostiquer au plus vite une éventuelle séroconversion asymptomatique. Le vaccin étant vivant atténué, il ne peut pas être administré en cours de grossesse, mais devra être réalisé **immédiatement après l'accouchement**."
      },
      {
        id: "rub_10",
        text: "Concernant l'épidémiologie de la rubéole et l'impact de la vaccination en Algérie, quelles affirmations sont exactes ? (Sélectionnez les réponses exactes)",
        options: [
          "A. La généralisation du vaccin combiné ROR dans le calendrier national de vaccination (PEV) a permis de réduire drastiquement l'incidence des cas de rubéole congénitale.",
          "B. Le vaccin ROR est un vaccin inerte (tué) qui ne présente aucun risque de réaction fébrile.",
          "C. Les cas d'éruption fébrile suspecte chez l'enfant font l'objet d'une surveillance et d'une confirmation biologique (souvent par prélèvement salivaire ou sérologie IgM).",
          "D. Le taux de couverture vaccinale du ROR est un indicateur clé pour l'élimination de la rubéole.",
          "E. La rubéole a totalement disparu d'Algérie et le vaccin n'est plus obligatoire."
        ],
        correct: [0, 2, 3],
        type: "multiple",
        explanation: "L'introduction du vaccin ROR (vivant atténué) a considérablement réduit la circulation du virus de la rubéole et le risque d'infection chez les futures mères. En Algérie, les suspicions de rougeole et de rubéole font l'objet d'une notification et d'une enquête épidémiologique systématique avec confirmation de laboratoire pour surveiller l'élimination de ces maladies infectieuses."
      }
    ]
  }
];

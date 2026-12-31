import products from './products.json'

// Product ranges with their own page: what buyers search for ("tuyau d’arrosage", "tapis caoutchouc"…).
// General buying advice only; no pressure, diameter or certification that SONOTIC has not confirmed.
const RANGES = [
  {
    slug: 'tuyaux-pvc-transparents',
    ids: ['tuyau-cristal', 'tuyau-cristaltex', 'tuyau-metalflex'],
    name: { fr: 'Tuyaux PVC transparents', en: 'Clear PVC hoses', ar: 'أنابيب PVC الشفافة' },
    title: { fr: ['Tuyaux PVC', 'transparents'], en: ['Clear PVC', 'hoses'], ar: ['أنابيب PVC', 'الشفافة'] },
    desc: { fr: 'Tuyau PVC cristal, tressé ou à spirale métallique : trois tuyaux transparents pour voir passer le liquide, chez SONOTIC à Casablanca.', en: 'Plain, braided or metal-spiral PVC: three clear hoses that let you see the liquid flow, at SONOTIC in Casablanca, Morocco.', ar: 'أنبوب PVC كريستال عادي أو مضفور أو بلولب معدني: ثلاثة أنابيب شفافة لمراقبة مرور السائل، لدى سونوتيك بالدار البيضاء.' },
    faq: [
      { q: { fr: 'Quel tuyau transparent pour de l’eau sous pression ?', en: 'Which clear hose for pressurised water?', ar: 'أي أنبوب شفاف للماء تحت الضغط؟' }, a: { fr: 'Le Cristaltex : sa tresse l’aide à tenir la pression. Le Cristal simple convient aux transferts sans pression.', en: 'Cristaltex: its braid helps it hold pressure. Plain Cristal suits transfers without pressure.', ar: 'كريستالتكس، لأن ضفيرته تساعده على تحمل الضغط. أما كريستال العادي فيناسب النقل بدون ضغط.' } },
      { q: { fr: 'Peut-on aspirer avec un tuyau transparent ?', en: 'Can a clear hose be used for suction?', ar: 'هل يمكن الشفط بأنبوب شفاف؟' }, a: { fr: 'Oui, avec le Métalflex : sa spirale métallique l’empêche de s’écraser.', en: 'Yes, with Métalflex: its metal spiral stops it collapsing.', ar: 'نعم، بأنبوب ميتالفليكس، لأن لولبه المعدني يمنعه من الانطباق.' } },
    ],
  },
  {
    slug: 'tuyaux-aspiration-ventilation',
    ids: ['tuyau-spiral', 'tuyau-aspiration-renforce', 'tuyau-ventilation-polyurethane', 'tuyau-metalflex'],
    name: { fr: 'Tuyaux d’aspiration et ventilation', en: 'Suction and ventilation hoses', ar: 'أنابيب الشفط والتهوية' },
    title: { fr: ['Tuyaux d’aspiration', 'et de ventilation'], en: ['Suction and', 'ventilation hoses'], ar: ['أنابيب الشفط', 'والتهوية'] },
    desc: { fr: 'Tuyaux d’aspiration pour motopompe, gaines de ventilation en polyuréthane et tuyaux spiralés, chez SONOTIC à Casablanca.', en: 'Suction hoses for motor pumps, polyurethane ventilation ducts and spiral hoses, at SONOTIC in Casablanca, Morocco.', ar: 'أنابيب شفط للمضخات وأنابيب تهوية من البولي يوريثان وأنابيب لولبية، لدى سونوتيك بالدار البيضاء.' },
    faq: [
      { q: { fr: 'Quel tuyau d’aspiration pour une motopompe ?', en: 'Which suction hose for a motor pump?', ar: 'أي أنبوب شفط يناسب المضخة؟' }, a: { fr: 'Un tuyau à spirale rigide, du même diamètre que l’entrée de la pompe. Un tuyau plat ne convient qu’au refoulement.', en: 'A hose with a rigid spiral, in the same diameter as the pump inlet. Lay-flat hose only suits discharge.', ar: 'أنبوب بلولب صلب وبقطر مطابق لمدخل المضخة. أما الأنبوب المسطح فيناسب الدفع فقط.' } },
      { q: { fr: 'Quelle gaine pour aspirer poussières et copeaux ?', en: 'Which duct for dust and chips?', ar: 'أي أنبوب لشفط الغبار والنشارة؟' }, a: { fr: 'La gaine en polyuréthane, souple et résistante à l’abrasion.', en: 'The polyurethane duct, flexible and resistant to abrasion.', ar: 'أنبوب البولي يوريثان، لأنه مرن ومقاوم للاحتكاك.' } },
    ],
  },
  {
    slug: 'tuyaux-arrosage-eau',
    ids: ['tuyau-d-arrosage', 'tuyau-orange-winner', 'tuyau-pompier-plat'],
    name: { fr: 'Tuyaux d’arrosage et d’eau', en: 'Watering and water hoses', ar: 'أنابيب الري والماء' },
    title: { fr: ['Tuyaux d’arrosage', 'et d’eau'], en: ['Watering and', 'water hoses'], ar: ['أنابيب الري', 'والماء'] },
    desc: { fr: 'Tuyau d’arrosage tressé, tuyau anti-torsion Winner et tuyau plat pour pompage et irrigation, chez SONOTIC à Casablanca.', en: 'Braided garden hose, Winner anti-twist hose and lay-flat hose for pumping and irrigation, at SONOTIC in Casablanca, Morocco.', ar: 'أنبوب ري مضفور وأنبوب وينر المضاد للالتواء وأنبوب مسطح للضخ والسقي، لدى سونوتيك بالدار البيضاء.' },
    faq: [
      { q: { fr: 'Quel tuyau d’arrosage ne se plie pas ?', en: 'Which garden hose does not kink?', ar: 'أي أنبوب ري لا ينثني؟' }, a: { fr: 'Un tuyau anti-torsion comme le Winner, renforcé par une tresse.', en: 'An anti-twist hose such as Winner, reinforced with a braid.', ar: 'أنبوب مضاد للالتواء مثل وينر، المقوّى بضفيرة.' } },
      { q: { fr: 'Quel tuyau pour l’irrigation agricole ?', en: 'Which hose for farm irrigation?', ar: 'أي أنبوب للسقي الفلاحي؟' }, a: { fr: 'Le tuyau plat pour amener l’eau depuis la pompe : il s’enroule et se range facilement.', en: 'Lay-flat hose to carry water from the pump: it rolls up and stores easily.', ar: 'الأنبوب المسطح لنقل الماء من المضخة، فهو سهل اللف والتخزين.' } },
    ],
  },
  {
    slug: 'raccords-colliers-de-serrage',
    ids: ['raccord-symetrique', 'raccord-viltage', 'bouchon-raccord', 'collier-de-serrage-inox', 'collier-de-serrage-a-griffe'],
    name: { fr: 'Raccords et colliers de serrage', en: 'Couplings and hose clamps', ar: 'الوصلات وأطواق الشد' },
    title: { fr: ['Raccords et', 'colliers de serrage'], en: ['Couplings and', 'hose clamps'], ar: ['الوصلات', 'وأطواق الشد'] },
    desc: { fr: 'Raccords symétriques, bouchons, colliers de serrage inox et à griffe pour tuyaux industriels, chez SONOTIC à Casablanca.', en: 'Symmetrical couplings, caps, stainless and claw hose clamps for industrial hoses, at SONOTIC in Casablanca, Morocco.', ar: 'وصلات متماثلة وسدادات وأطواق شدّ من الفولاذ المقاوم للصدأ وبمخالب للأنابيب الصناعية، لدى سونوتيك بالدار البيضاء.' },
    faq: [
      { q: { fr: 'Comment choisir un collier de serrage ?', en: 'How do I choose a hose clamp?', ar: 'كيف أختار طوق الشد؟' }, a: { fr: 'Montez le tuyau sur le raccord, puis mesurez son diamètre extérieur. En milieu humide, prenez l’inox.', en: 'Fit the hose on the coupling, then measure its outer diameter. In damp places, take stainless steel.', ar: 'ركّبوا الأنبوب على الوصلة ثم قيسوا قطره الخارجي. وفي الأماكن الرطبة اختاروا الفولاذ المقاوم للصدأ.' } },
      { q: { fr: 'Qu’est-ce qu’un raccord symétrique ?', en: 'What is a symmetrical coupling?', ar: 'ما هي الوصلة المتماثلة؟' }, a: { fr: 'Un raccord sans mâle ni femelle : deux moitiés identiques s’accrochent par leurs griffes en tournant.', en: 'A coupling with no male or female side: two identical halves hook together by their claws with a twist.', ar: 'وصلة بدون طرف ذكر أو أنثى: نصفان متطابقان يتشابكان بالمخالب عند التدوير.' } },
    ],
  },
  {
    slug: 'tapis-caoutchouc',
    ids: ['tapis-caoutchouc-strie', 'tapis-pastilles-noir', 'tapis-pastilles-gris', 'tapis-caoutchouc-sbr'],
    name: { fr: 'Tapis en caoutchouc', en: 'Rubber mats', ar: 'البسط المطاطية' },
    title: { fr: ['Tapis en', 'caoutchouc'], en: ['Rubber', 'mats'], ar: ['البسط', 'المطاطية'] },
    desc: { fr: 'Tapis caoutchouc strié, à pastilles noir ou gris, et feuille SBR lisse en rouleau pour sols et ateliers, chez SONOTIC à Casablanca.', en: 'Ribbed, black or grey studded rubber mats and smooth SBR sheet in rolls for floors and workshops, at SONOTIC in Casablanca.', ar: 'بسط مطاطية مخططة وبأقراص سوداء أو رمادية ومطاط SBR أملس على شكل لفائف للأرضيات والورشات، لدى سونوتيك بالدار البيضاء.' },
    faq: [
      { q: { fr: 'Tapis strié ou à pastilles ?', en: 'Ribbed or studded mat?', ar: 'بساط مخطط أم بأقراص؟' }, a: { fr: 'Strié pour les couloirs et entrées, faciles à balayer dans le sens des stries. À pastilles pour l’adhérence dans toutes les directions.', en: 'Ribbed for corridors and entrances, easy to sweep along the ribs. Studded for grip in every direction.', ar: 'المخطط للممرات والمداخل لسهولة كنسه في اتجاه الخطوط، والأقراص للثبات في كل الاتجاهات.' } },
      { q: { fr: 'Quel caoutchouc pour découper des joints ?', en: 'Which rubber for cutting gaskets?', ar: 'أي مطاط لقص الحشيات؟' }, a: { fr: 'La feuille lisse SBR, pour un usage sec ou à l’eau. Évitez-la au contact des huiles.', en: 'Smooth SBR sheet, for dry use or water. Avoid it in contact with oils.', ar: 'مطاط SBR الأملس للاستعمال الجاف أو مع الماء. تجنبوا ملامسته للزيوت.' } },
    ],
  },
]

export const ranges = RANGES.map(({ ids, ...range }) => ({ ...range, path: `/gammes/${range.slug}`, products: ids.map((id) => products.find((p) => p.id === id)) }))
export const rangeOf = (product) => ranges.find((range) => range.products.includes(product))

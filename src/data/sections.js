// `wall` drives the drawn wall thickness only; it is illustrative, not a specification.
export const materials = [
  { name: { fr: 'PVC', en: 'PVC', ar: 'PVC' }, wall: 16, desc: { fr: 'Léger, résistant à la corrosion et aux produits chimiques, facile à installer.', en: 'Lightweight, resistant to corrosion and chemicals, easy to install.', ar: 'خفيف، مقاوم للتآكل والمواد الكيميائية، وسهل التركيب.' } },
  { name: { fr: 'HDPE', en: 'HDPE', ar: 'HDPE' }, wall: 26, desc: { fr: 'Flexible et très résistant aux chocs, adapté aux réseaux enterrés et à l’irrigation.', en: 'Flexible and highly impact-resistant, suited to buried networks and irrigation.', ar: 'مرن ومقاوم جدًا للصدمات، مناسب للشبكات المدفونة والسقي.' } },
  { name: { fr: 'Acier', en: 'Steel', ar: 'فولاذ' }, wall: 10, desc: { fr: 'Haute résistance mécanique pour les fortes pressions et les environnements industriels.', en: 'High mechanical strength for high pressures and industrial environments.', ar: 'مقاومة ميكانيكية عالية للضغوط المرتفعة والبيئات الصناعية.' } },
  { name: { fr: 'Béton', en: 'Concrete', ar: 'خرسانة' }, wall: 40, desc: { fr: 'Robuste et durable pour les grands ouvrages d’assainissement.', en: 'Robust and durable for large sanitation works.', ar: 'متينة وطويلة الأمد لمنشآت التطهير الكبرى.' } },
]

export const sectors = [
  { to: '/products', name: { fr: 'Eau potable', en: 'Drinking water', ar: 'الماء الصالح للشرب' }, desc: { fr: 'Approvisionnement et distribution d’eau.', en: 'Water supply and distribution.', ar: 'التزويد بالماء وتوزيعه.' } },
  { to: '/products', name: { fr: 'Assainissement', en: 'Sanitation', ar: 'التطهير' }, desc: { fr: 'Réseaux d’évacuation des eaux usées.', en: 'Wastewater drainage networks.', ar: 'شبكات تصريف المياه العادمة.' } },
  { to: '/products/tuyau-d-arrosage', name: { fr: 'Irrigation', en: 'Irrigation', ar: 'السقي' }, desc: { fr: 'Des tuyaux adaptés à l’agriculture.', en: 'Hoses suited to agriculture.', ar: 'أنابيب ملائمة للفلاحة.' } },
  { to: '/products?cat=ind', name: { fr: 'Industrie', en: 'Industry', ar: 'الصناعة' }, desc: { fr: 'Air comprimé, fluides techniques, production.', en: 'Compressed air, technical fluids, production.', ar: 'الهواء المضغوط والسوائل التقنية والإنتاج.' } },
  { to: '/products?cat=food', name: { fr: 'Agroalimentaire', en: 'Food industry', ar: 'الصناعة الغذائية' }, desc: { fr: 'Transfert alimentaire en toute sécurité.', en: 'Safe food-grade transfer.', ar: 'نقل آمن للمواد الغذائية.' } },
]

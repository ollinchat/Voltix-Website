export interface PartnerLogo {
  id: string;
  name: string;
  image: string;
}

export const PARTNER_LOGO_CAPACITY = 30;

// First batch mapped from uploaded assets (1-10).
export const PARTNER_LOGOS: PartnerLogo[] = [
  { id: 'opc', name: 'OPC', image: '/images/partners/opc.png' },
  { id: 'ww-afco-steel', name: 'W&W | AFCO STEEL', image: '/images/partners/ww-afco-steel.png' },
  { id: 'israel-railways', name: 'Israel Railways', image: '/images/partners/israel-railways.png' },
  { id: 'sugat', name: 'Sugat', image: '/images/partners/sugat.png' },
  { id: 'jll', name: 'JLL', image: '/images/partners/jll.png' },
  {
    id: 'shikun-binui-solel-boneh',
    name: 'Shikun & Binui Solel Boneh',
    image: '/images/partners/shikun-binui-solel-boneh.png',
  },
  { id: 'jacobs', name: 'Jacobs', image: '/images/partners/jacobs.png' },
  { id: 'air-products', name: 'Air Products', image: '/images/partners/air-products.png' },
  { id: 'electra', name: 'Electra', image: '/images/partners/electra.png' },
  { id: 'exyte', name: 'Exyte', image: '/images/partners/exyte.png' },
  { id: 'hoffman-construction-company', name: 'Hoffman Construction Company', image: '/images/partners/hoffman-construction-company.png' },
  { id: 'esindus', name: 'Esindus', image: '/images/partners/esindus.png' },
  { id: 'idom', name: 'IDOM', image: '/images/partners/idom.png' },
  { id: 'rd-energy', name: 'RD Energy', image: '/images/partners/rd-energy.png' },
  { id: 'israel-corp', name: 'Israel Corp.', image: '/images/partners/israel-corp.png' },
  { id: 'beumer-group', name: 'Beumer Group', image: '/images/partners/beumer-group.png' },
  { id: 'mw-group', name: 'M+W Group', image: '/images/partners/mw-group.png' },
  { id: 'yiftah', name: 'Yiftah', image: '/images/partners/yiftah.png' },
  { id: 'kav-hator', name: 'Kav Hator', image: '/images/partners/kav-hator.png' },
  {
    id: 'menolead-herut-systems',
    name: 'Menolead Herut Systems',
    image: '/images/partners/menolead-herut-systems.png',
  },
];

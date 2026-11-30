// Reviewed public sources and newsletter proposal: docs/CONTACT_AND_NEWSLETTER.md.
export const contactCheckedAt = '2026-11-04';
export const contactSource = 'https://www.klub-kms.si/';
export const clubContact = {
  address: 'Vetrinjska ulica 30',
  city: '2000 Maribor',
  email: 'info@klub-kms.si',
  phone: '040 985 088',
  phoneHref: 'tel:+38640985088',
  phoneContact: 'Urban Kavkler, predsednik',
  officeHours: [
    { days: 'Ponedeljek–četrtek', hours: '7.00–14.00' },
    { days: 'Petek', hours: '6.00–12.00' },
  ],
};
const pisarnaDestination = `Pisarna, ${clubContact.address}, ${clubContact.city}, Slovenija`;
export const pisarnaDirectionsUrl = `https://www.google.com/maps/dir/?${new URLSearchParams({ api: '1', destination: pisarnaDestination })}`;

export const socials = {
  instagram: 'https://www.instagram.com/klubmariborskihstudentov/',
  facebook: 'https://www.facebook.com/KlubMariborskihStudentov',
  youtube: 'https://www.youtube.com/channel/UC2d1WdMgAftMEOMJWur_iBg',
};

// ============================================
// SECTION PINS - 4-digit pins for each section
// ============================================
const sectionPins = {
  // Grade 7
  'St. Anthony': '0017',
  'St. Elizabeth': '0027',
  'St. Francis': '0037',
  'St. Joseph': '0047',
  'St. Michael': '0057',
  'St. Roque': '0067',
  'St. Thomas': '0077',
  
  // Grade 8
  'St. Andrew': '0018',
  'St. Jude': '0028',
  'St. Lorenzo': '0038',
  'St. Martin': '0048',
  'St. Paul': '0058',
  'St. Peter': '0068',
  
  // Grade 9
  'St Agnes': '0019',
  'St. Anne': '0029',
  'St. Bernadette': '0039',
  'St. Bridget': '0049',
  'St. Monica': '0059',
  'St. Therese': '0069',
  
  // Grade 10
  'St. Benedict': '0101',
  'St. John': '0102',
  'St. Luke': '0103',
  'St. Mark': '0104',
  'St. Matthew': '0105',
  'St. Phillip': '0106',
  
  // Grade 11
  'St. Gregory': '0111',
  'St. Ignatius': '0112',
  'St. Pedro Calungsod': '0113',
  'St. James': '0114',
  'St. Timothy': '0115',
  'St. Hannibal': '0116',
  'St. Pio': '0117',
  
  // Grade 12
  'St. Margaret': '0121',
  'St. Martha': '0122',
  'St. Rita of Casia': '0123',
  'St. Philomena': '0124',
  'St. Teresa de Avila': '0125',
  'St. Agatha': '0126',
  'St. Gertrude': '0127'
};

const sectionsByGrade = {
  'Grade 7': [
    { name: 'St. Anthony', strand: null },
    { name: 'St. Elizabeth', strand: null },
    { name: 'St. Francis', strand: null },
    { name: 'St. Joseph', strand: null },
    { name: 'St. Michael', strand: null },
    { name: 'St. Roque', strand: null },
    { name: 'St. Thomas', strand: null }
  ],
  'Grade 8': [
    { name: 'St. Andrew', strand: null },
    { name: 'St. Jude', strand: null },
    { name: 'St. Lorenzo', strand: null },
    { name: 'St. Martin', strand: null },
    { name: 'St. Paul', strand: null },
    { name: 'St. Peter', strand: null }
  ],
  'Grade 9': [
    { name: 'St Agnes', strand: null },
    { name: 'St. Anne', strand: null },
    { name: 'St. Bernadette', strand: null },
    { name: 'St. Bridget', strand: null },
    { name: 'St. Monica', strand: null },
    { name: 'St. Therese', strand: null }
  ],
  'Grade 10': [
    { name: 'St. Benedict', strand: null },
    { name: 'St. John', strand: null },
    { name: 'St. Luke', strand: null },
    { name: 'St. Mark', strand: null },
    { name: 'St. Matthew', strand: null },
    { name: 'St. Phillip', strand: null }
  ],
  'Grade 11': [
    { name: 'St. Gregory', strand: 'STEM' },
    { name: 'St. Ignatius', strand: 'STEM' },
    { name: 'St. Pedro Calungsod', strand: 'STEM' },
    { name: 'St. James', strand: 'HUMSS' },
    { name: 'St. Timothy', strand: 'HUMSS' },
    { name: 'St. Hannibal', strand: 'TVL' },
    { name: 'St. Pio', strand: 'ABM' }
  ],
  'Grade 12': [
    { name: 'St. Margaret', strand: 'STEM' },
    { name: 'St. Martha', strand: 'STEM' },
    { name: 'St. Rita of Casia', strand: 'STEM' },
    { name: 'St. Philomena', strand: 'HUMSS' },
    { name: 'St. Teresa de Avila', strand: 'HUMSS' },
    { name: 'St. Agatha', strand: 'TVL' },
    { name: 'St. Gertrude', strand: 'ABM' }
  ]
};

module.exports = { sectionPins, sectionsByGrade };

import React from 'react';
import { 
  Document, 
  Page, 
  Text, 
  View, 
  StyleSheet, 
  PDFViewer, 
  Font,
  Image
} from '@react-pdf/renderer';

import NotoSansDevanagari from '@/app/api/helperfile/static/font/NotoSansDevanagari';
import NotoSansDevanagariBold from '@/app/api/helperfile/static/font/NotoSansDevanagariBold';
import NotoSansGujaratiBold from '@/app/api/helperfile/static/font/NotoSansGujarati-Bold';
import NotoSansGujaratiRegular from '@/app/api/helperfile/static/font/NotoSansGujarati-Regular';

import { pdfColors, TrsutData } from '@/lib/constentData';

// Register Devanagari Font
Font.register({
  family: 'NotoSansDevanagari',
  fonts: [
    {
      src: NotoSansDevanagari,
      fontWeight: 'normal',
    },
    {
      src: NotoSansDevanagariBold,
      fontWeight: 'bold',
    }
  ]
});

// Register Gujarati Font
Font.register({
  family: 'NotoSansGujrati',
  fonts: [
    {
      src: NotoSansGujaratiRegular,
      fontWeight: 'normal',
    },
    {
      src: NotoSansGujaratiBold,
      fontWeight: 'bold',
    }
  ]
});

// ─── Language Detection Per Field ─────────────────────────────────────────────
const detectFieldLanguage = (text) => {
  if (!text) return 'gujarati'; // Default to Gujarati for empty
  
  const str = String(text).trim();
  
  // Gujarati script: ૦-૯ અ-ז (Unicode: 0A80-0AFF)
  if (/[\u0A80-\u0AFF]/.test(str)) return 'gujarati';
  
  // Devanagari script: ० - ९ अ - ह (Unicode: 0900-097F)
  if (/[\u0900-\u097F]/.test(str)) return 'hindi';
  
  // Default to Gujarati for Latin script
  return 'gujarati';
};

// ─── Language Config ──────────────────────────────────────────────────────────
const LANG_CONFIG = {
  gujarati: {
    font: 'NotoSansGujrati',
    labels: {
      membershipNo:     'સભ્યતા ક્રમાંક:',
      date:             'તારીખ:',
      name:             'નામ:',
      fatherHusbandName:'પિતા/પતિનું નામ:',
      gotra:            'ગોત્ર:',
      jati:             'જ્ઞાતિ:',
      dob:              'જન્મ તારીખ:',
      mobile:           'મોબાઇલ નંબર:',
      aadhaar:          'આધાર નંબર:',
      village:          'ગામ/શહેરનું નામ:',
      district:         'જિલ્લો:',
      state:            'રાજ્ય:',
      guardianName:     'વારસદારનું નામ:',
      guardianRelation: 'સંબંધ:',
      joinFees:         'સભ્યતા શુલ્ક:',
      schemeName:       'યોજના નામ:',
      cooperationAmt:   (eventLabel) => `દરેક ${eventLabel} પર સહયોગ રકમ:`,
      rupees:           'રૂપીયા',
      ageGroup:         'આયુ વર્ગ:',
      locationGroup:    'સ્થાન સમૂહ:',
      agent:            'કાર્યકર્તા',
      founder:          'સંસ્થાપક',
      memberPhoto:      'સભ્ય ફોટો',
      membershipForm:   'સભ્યતા ફોર્મ',
      death:            'મૃત્યુ',
      marriage:         'લગ્ન',
      pending:          'બાકી',
    }
  },
  hindi: {
    font: 'NotoSansDevanagari',
    labels: {
      membershipNo:     'सदस्यता क्रमांक:',
      date:             'दिनांक:',
      name:             'नाम:',
      fatherHusbandName:'पिता/पति का नाम:',
      gotra:            'गोत्र:',
      jati:             'जाति:',
      dob:              'जन्म दिनांक:',
      mobile:           'मोबाईल नंबर:',
      aadhaar:          'आधार नंबर:',
      village:          'गाँव/शहर का नाम:',
      district:         'जिला:',
      state:            'राज्य:',
      guardianName:     'वारिसदार का नाम:',
      guardianRelation: 'संबंध:',
      joinFees:         'सदस्यता शुल्क:',
      schemeName:       'योजना नाम:',
      cooperationAmt:   (eventLabel) => `प्रत्येक ${eventLabel} पर सहयोग राशि:`,
      rupees:           'रुपये',
      ageGroup:         'आयु वर्ग:',
      locationGroup:    'स्थान समूह:',
      agent:            'कार्यकर्ता',
      founder:          'संस्थापक',
      memberPhoto:      'सदस्य फोटो',
      membershipForm:   'सदस्यता फॉर्म',
      death:            'मृत्यु',
      marriage:         'विवाह',
      pending:          'बकाया',
    }
  }
};

const styles = StyleSheet.create({
  page: {
    backgroundColor: pdfColors.bgColor,
    fontFamily: 'NotoSansGujrati',
    padding: 12,
  },
  outerBorder: {
    border: `4px solid ${pdfColors.borderColor}`,
    padding: 5,
    height: '100%',
    borderRadius: 4,
  },
  innerBorder: {
    border: `2px solid ${pdfColors.borderColor}`,
    padding: 9,
    height: '100%',
    borderRadius: 2,
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
  },
  topText: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
    paddingHorizontal: 5,
  },
  smallText: {
    fontSize: 8,
    color: pdfColors.headingColor,
    fontWeight: 'bold',
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 6,
  },
  mainTitle: {
    fontSize: 20,
    color: pdfColors.headingColor,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 2,
    letterSpacing: 0.5,
  },
  subTitle: {
    fontSize: 12,
    color: pdfColors.headingColor,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 3,
  },
  address: {
    fontSize: 8,
    color: '#333',
    textAlign: 'center',
    marginBottom: 2,
    lineHeight: 1.4,
    maxWidth: '85%',
  },
  phoneNumbers: {
    fontSize: 8.5,
    color: '#000',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  schemeBox: {
    backgroundColor: pdfColors.schemeColor,
    borderRadius: 10,
    paddingVertical: 4,
    paddingHorizontal: 20,
    alignSelf: 'center',
    marginBottom: 2,
  },
  schemeText: {
    fontSize: 11,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  photoBox: {
    position: 'absolute',
    right: 9,
    top: 115,
    border: '1.5px solid #333',
    width: 60,
    height: 60,
    backgroundColor: '#f8f8f8',
    borderRadius: 3,
    overflow: 'hidden',
    zIndex: 100,
  },
  extraImageURLBox: {
    position: 'absolute',
    right: 9,
    top: 180,
    border: '1.5px solid #333',
    width: 60,
    height: 60,
    backgroundColor: '#f8f8f8',
    borderRadius: 3,
    overflow: 'hidden',
    zIndex: 100,
  },
  photoImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    zIndex: 100,
  },
  photoLabel: {
    fontSize: 8,
    textAlign: 'center',
    color: '#666',
    paddingTop: 28,
  },
  formSection: {
    marginTop: 8,
    flex: 1,
    paddingHorizontal: 4,
  },
  serialNumber: {
    position: 'absolute',
    top: -8,
    right: 18,
    fontSize: 10,
    color: '#000',
    fontWeight: 'bold',
    backgroundColor: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 2,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 5,
    alignItems: 'flex-start',
  },
  fullRow: {
    flexDirection: 'row',
    marginBottom: 5,
    width: '80%',
    alignItems: 'flex-start',
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  halfField: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    marginRight: '2%',
  },
  label: {
    fontSize: 9,
    color: '#000',
    marginRight: 4,
    whiteSpace: 'nowrap',
    fontFamily: 'NotoSansGujrati',
  },
  value: {
    fontSize: 9.5,
    color: '#000',
    fontWeight: 'bold',
    borderBottom: '1px dotted #333',
    paddingBottom: 3,
    paddingHorizontal: 5,
    minHeight: 15,
    flex: 1,
    textTransform: 'capitalize'
  },
  valueFixed: {
    fontSize: 9.5,
    color: '#000',
    fontWeight: 'bold',
    borderBottom: '1px dotted #333',
    paddingBottom: 3,
    paddingHorizontal: 5,
    minHeight: 15,
  },
  detailsBox: {
    marginTop: 5,
    marginBottom: 5,
    fontSize: 7.5,
    color: '#000',
    textAlign: 'justify',
    lineHeight: 1.4,
    paddingHorizontal: 8,
    paddingVertical: 6,
    backgroundColor: '#f9f9f9',
    borderRadius: 3,
    border: '0.5px solid #ddd',
  },
  footerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 'auto',
    paddingTop: 8,
    paddingHorizontal: 4,
    borderTop: '1px solid #e0e0e0',
  },
  footerBox: {
    flexDirection: 'column',
    alignItems: 'center',
    width: '48%',
  },
  footerValue: {
    fontSize: 9,
    color: '#000',
    fontWeight: 'bold',
    borderBottom: '1px solid #333',
    paddingBottom: 8,
    minWidth: 110,
    textAlign: 'center',
    marginBottom: 3,
  },
  footerLabel: {
    fontSize: 8.5,
    color: '#000',
    fontWeight: 'bold',
    marginTop: 2,
  },
  watermark: {
    position: 'absolute',
    left: '32mm',
    top: '60mm',
    width: '70mm',
    height: '60mm',
    opacity: 0.08,
    zIndex: 0,
  },
  watermarkImage: {
    width: '100%',
    height: '100%',
  },
  highlightAmount: {
    backgroundColor: '#fff3cd',
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 2,
    borderBottom: 'none',
  },
  twoColumnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
    width: '80%',
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  amountLabel: {
    fontSize: 9,
    color: '#000',
    marginRight: 4,
    fontFamily: 'NotoSansGujrati',
  },
  amountValue: {
    fontSize: 9.5,
    color: '#000',
    fontWeight: 'bold',
    backgroundColor: '#fff3cd',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 2,
    minWidth: 60,
    textAlign: 'center',
  },
  regCinText: {
    fontSize: 7.8,
    color: '#333',
    fontWeight: 'bold',
    letterSpacing: 0.2,
    marginBottom: 3,
  }
});

// ─── Dynamic Value Component ──────────────────────────────────────────────────
const DynamicValue = ({ value, style }) => {
  const fieldLang = detectFieldLanguage(value);
  const fieldFont = LANG_CONFIG[fieldLang].font;
  
  return (
    <Text style={[style, { fontFamily: fieldFont }]}>
      {value || '---'}
    </Text>
  );
};

// ─── Utility Functions ─────────────────────────────────────────────────────────
function formatToHundreds(num) {
  return (num / 100).toFixed(2);
}

// ─── Registration Form Page Component ──────────────────────────────────────────
const RegFormPage = ({ data, selectedProgram, defaultLanguage = 'gujarati' }) => {
  const lang = LANG_CONFIG[defaultLanguage] || LANG_CONFIG.gujarati;
  const L = lang.labels;

  // Detect event label language
  const eventLabelLang = detectFieldLanguage(data?.state || '');
  const eventLabel = selectedProgram?.isSuraksha
    ? LANG_CONFIG[eventLabelLang].labels.death
    : LANG_CONFIG[eventLabelLang].labels.marriage;

  return (
    <Page size="A5" orientation="portrait" style={styles.page}>
      <View style={styles.outerBorder}>
        <Text style={styles.serialNumber}>{data?.registrationNumber}</Text>
        <View style={styles.innerBorder}>

          {/* Top Prayer Text */}
          <View style={styles.topText}>
            {TrsutData?.topTitle?.map((text, index) => (
              <Text key={index} style={[styles.smallText, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                {text}
              </Text>
            ))}
          </View>

          {/* Watermark */}
          {TrsutData?.logo && (
            <View style={styles.watermark}>
              <Image src={TrsutData.logo} style={styles.watermarkImage} />
            </View>
          )}

          {/* Header Section */}
          <View style={styles.headerSection}>
            <DynamicValue 
              value={TrsutData?.name} 
              style={[styles.mainTitle, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}
            />

            {TrsutData?.cityState && (
              <DynamicValue 
                value={TrsutData.cityState}
                style={[styles.subTitle, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}
              />
            )}

            {TrsutData?.regNo && (
              <Text style={[styles.regCinText, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                {TrsutData.regNo}
              </Text>
            )}

            {TrsutData?.address && (
              <DynamicValue 
                value={TrsutData.address}
                style={[styles.address, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}
              />
            )}

            {TrsutData?.contact && (
              <DynamicValue 
                value={TrsutData.contact}
                style={[styles.phoneNumbers, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}
              />
            )}

            <View style={styles.schemeBox}>
              <DynamicValue 
                value={L.membershipForm}
                style={[styles.schemeText, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}
              />
            </View>
          </View>

          {/* Photo Boxes */}
          <View style={styles.photoBox}>
            {data?.photoURL ? (
              <Image src={data.photoURL} style={styles.photoImage} />
            ) : (
              <Text style={[styles.photoLabel, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                {L.memberPhoto}
              </Text>
            )}
          </View>

          <View style={styles.extraImageURLBox}>
            {data?.extraImageURL ? (
              <Image src={data.extraImageURL} style={styles.photoImage} />
            ) : (
              <Text style={[styles.photoLabel, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                {L.memberPhoto}
              </Text>
            )}
          </View>

          {/* Form Fields */}
          <View style={styles.formSection}>

            {/* Row 1: Registration Number and Date */}
            <View style={styles.twoColumnRow}>
              <View style={styles.halfField}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.membershipNo}
                </Text>
                <DynamicValue value={data?.registrationNumber} style={[styles.valueFixed, { minWidth: 65 }]} />
              </View>
              <View style={styles.halfField}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.date}
                </Text>
                <DynamicValue value={data?.dateJoin} style={[styles.valueFixed, { minWidth: 80 }]} />
              </View>
            </View>

            {/* Name */}
            <View style={styles.fullRow}>
              <View style={styles.field}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.name}
                </Text>
                <DynamicValue value={data?.displayName} style={[styles.value, { width: '80%' }]} />
              </View>
            </View>

            {/* Father/Husband Name */}
            <View style={styles.fullRow}>
              <View style={styles.field}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.fatherHusbandName}
                </Text>
                <DynamicValue value={data?.fatherName} style={styles.value} />
              </View>
            </View>

            {/* Gotra and Jati */}
            <View style={styles.twoColumnRow}>
              <View style={styles.halfField}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.gotra}
                </Text>
                <DynamicValue value={data?.gotra} style={styles.value} />
              </View>
              <View style={styles.halfField}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.jati}
                </Text>
                <DynamicValue value={data?.jati} style={styles.value} />
              </View>
            </View>

            {/* Date of Birth */}
            <View style={styles.fullRow}>
              <View style={styles.field}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.dob}
                </Text>
                <DynamicValue value={data?.bobDate} style={styles.value} />
              </View>
            </View>

            {/* Mobile Number */}
            <View style={[styles.fullRow, { width: '100%' }]}>
              <View style={styles.field}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.mobile}
                </Text>
                <DynamicValue value={data?.phone} style={styles.value} />
              </View>
            </View>

            {/* Aadhaar Number */}
            <View style={[styles.fullRow, { width: '100%' }]}>
              <View style={styles.field}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.aadhaar}
                </Text>
                <DynamicValue value={data?.aadhaarNo} style={styles.value} />
              </View>
            </View>

            {/* Village/City */}
            <View style={[styles.fullRow, { width: '100%' }]}>
              <View style={styles.field}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.village}
                </Text>
                <DynamicValue value={data?.village} style={styles.value} />
              </View>
            </View>

            {/* District and State */}
            <View style={[styles.twoColumnRow, { width: '100%' }]}>
              <View style={styles.halfField}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.district}
                </Text>
                <DynamicValue value={data?.district} style={styles.value} />
              </View>
              <View style={styles.halfField}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.state}
                </Text>
                <DynamicValue value={data?.state} style={styles.value} />
              </View>
            </View>

            {/* Guardian Details */}
            <View style={[styles.twoColumnRow, { width: '100%' }]}>
              <View style={[styles.halfField, { width: '60%' }]}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.guardianName}
                </Text>
                <DynamicValue value={data?.guardian} style={styles.value} />
              </View>
              <View style={[styles.halfField, { width: '38%', marginRight: 0 }]}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.guardianRelation}
                </Text>
                <DynamicValue value={data?.guardianRelation} style={styles.value} />
              </View>
            </View>

            {/* Join Fees and Scheme Name */}
            <View style={[styles.twoColumnRow, { width: '100%' }]}>
              <View style={styles.halfField}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.joinFees}
                </Text>
                <Text style={styles.amountValue}>
                  ₹{formatToHundreds(data?.joinFees || 0)}/- {!data?.joinFeesDone ? L.pending : ''}
                </Text>
              </View>
              <View style={styles.halfField}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.schemeName}
                </Text>
                <DynamicValue value={selectedProgram?.hiname} style={styles.value} />
              </View>
            </View>

            {/* Payment Amount */}
            <View style={styles.amountRow}>
              <Text style={[styles.amountLabel, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                {L.cooperationAmt(eventLabel)}
              </Text>
              <Text style={styles.amountValue}>₹{data?.payAmount || '0'}/-</Text>
              <Text style={[styles.amountLabel, { marginLeft: 4, fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                {L.rupees}
              </Text>
            </View>

            {/* Age Group and Location Group */}
            <View style={styles.twoColumnRow}>
              <View style={styles.halfField}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.ageGroup}
                </Text>
                <DynamicValue value={data?.ageGroupRange} style={styles.value} />
              </View>
              <View style={styles.halfField}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.locationGroup}
                </Text>
                <DynamicValue value={data?.locationGroup} style={styles.value} />
              </View>
            </View>
          </View>

          {/* Details/Note Section */}
          {selectedProgram?.noteLine && (
            <View style={styles.detailsBox}>
              <DynamicValue 
                value={selectedProgram.noteLine}
                style={{ fontFamily: LANG_CONFIG[defaultLanguage].font }}
              />
            </View>
          )}

          {/* Footer Section */}
          <View style={styles.footerSection}>
            {/* Agent */}
            <View style={styles.footerBox}>
              <DynamicValue 
                value={`${data?.addedByName || '---'} (${data?.agentPhone || ''})`}
                style={[styles.footerValue, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}
              />
              <Text style={[styles.footerLabel, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                {L.agent}
              </Text>
            </View>

            {/* Organization */}
            <View style={styles.footerBox}>
              <DynamicValue 
                value={TrsutData?.trustPresident}
                style={[styles.footerValue, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}
              />
              <Text style={[styles.footerLabel, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                {L.founder}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </Page>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const RegFormPdf = ({ data, selectedProgram, defaultLanguage = 'gujarati' }) => {
  // Handle both single data object and array of data
  const membersArray = Array.isArray(data) ? data : (data ? [data] : []);

  if (membersArray.length === 0) {
    return (
      <Document>
        <Page>
          <Text>No data provided</Text>
        </Page>
      </Document>
    );
  }

  return (
    <Document>
      {membersArray.map((memberData, index) => (
        <RegFormPage
          key={memberData?.id || memberData?.registrationNumber || index}
          data={memberData}
          selectedProgram={selectedProgram}
          defaultLanguage={defaultLanguage}
        />
      ))}
    </Document>
  );
};

export default RegFormPdf;
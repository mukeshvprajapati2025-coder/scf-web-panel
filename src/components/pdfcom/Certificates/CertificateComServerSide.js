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

import { TrsutData } from '@/lib/constentData';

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
      dob:              'જન્મ તા.:',
      mobile:           'મોબાઇલ નંબર:',
      village:          'ગામ/શહેરનું નામ:',
      district:         'જિલ્લો:',
      state:            'રાજ્ય:',
      heir:             'વારસદાર:',
      cooperationAmt:   (eventLabel) => `દરેક ${eventLabel} પર સહયોગ રકમ:`,
      rupees:           'રૂ.',
      representative:   'કાર્યકર્તા',
      director:         'સંસ્થાપક ની સહી.',
      memberPhoto:      'સભ્ય ફોટો',
      death:            'મૃત્યુ',
      mamera:           'મામેરા',
      marriage:         'લગ્ન',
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
      dob:              'जन्म दि.:',
      mobile:           'मोबाईल नंबर:',
      village:          'गाँव/शहर का नाम:',
      district:         'जिला:',
      state:            'राज्य:',
      heir:             'वारिसदार:',
      cooperationAmt:   (eventLabel) => `प्रत्येक ${eventLabel} पर सहयोग राशि:`,
      rupees:           'रुपये',
      representative:   'प्रतिनिधि',
      director:         'निर्देशक',
      memberPhoto:      'सदस्य फोटो',
      death:            'देहांत',
      mamera:           'मायरा',
      marriage:         'विवाह',
    }
  }
};

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#ffffff',
    fontFamily: 'NotoSansGujrati',
    width: '210mm',
    height: '148mm',
    position: 'relative',
  },
  outerBorder: {
    height: '100%',
    width: '100%',
    position: 'relative',
  },
  innerBorder: {
    padding: 28,
    height: '100%',
    width: '100%',
    position: 'relative',
  },
  topText: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  smallText: {
    fontSize: 10,
    color: '#8B0000',
    fontWeight: 'bold',
    letterSpacing: 0.3,
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  logoImage: {
    width: 68,
    height: 68,
    borderRadius: 4,
  },
  logoImage1: {
    width: 78,
    height: 68,
    borderRadius: 4,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  mainTitle: {
    fontSize: 26,
    color: '#8B0000',
    fontWeight: 'bold',
    marginBottom: 4,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  subTitle: {
    fontSize: 13,
    color: '#000',
    fontWeight: 'bold',
    marginBottom: 3,
    letterSpacing: 0.3,
  },
  address: {
    fontSize: 9,
    color: '#333',
    textAlign: 'center',
    marginBottom: 3,
    lineHeight: 1.3,
    paddingHorizontal: 10,
  },
  phoneNumbers: {
    fontSize: 9,
    color: '#000',
    fontWeight: 'bold',
    marginBottom: 5,
    letterSpacing: 0.2,
  },
  schemeBox: {
    backgroundColor: '#1a0f5e',
    borderRadius: 14,
    paddingVertical: 3,
    paddingHorizontal: 14,
    alignSelf: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginTop: 8,
  },
  schemeText: {
    fontSize: 11,
    color: '#fff',
    fontWeight: 'bold',
    letterSpacing: 0.4,
    marginTop: 2,
  },
  formSection: {
    marginTop: 5,
    paddingHorizontal: 10,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 7,
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  label: {
    fontSize: 9.5,
    color: '#000',
    marginRight: 4,
    fontWeight: 'normal',
  },
  value: {
    fontSize: 10,
    color: '#000',
    fontWeight: 'bold',
    borderBottom: '1px dotted #000',
    paddingBottom: 2,
    paddingHorizontal: 5,
    minHeight: 16,
    textTransform:'capitalize'
  },
  memberIdBox: {
    position: 'absolute',
    right: 40,
    top: 150,
    border: '2px solid #333',
    width: 80,
    height: 80,
    backgroundColor: '#fff',
    borderRadius: 3,
    overflow: 'hidden',
  },
  memberIdText: {
    fontSize: 8,
    textAlign: 'center',
    color: '#666',
    marginTop: 2,
  },
  memberIdLabel: {
    fontSize: 8,
    textAlign: 'center',
    color: '#666',
    paddingTop: 10,
  },
  detailsSection: {
    marginTop: 6,
    fontSize: 8.5,
    color: '#000',
    textAlign: 'justify',
    lineHeight: 1.4,
    paddingHorizontal: 6,
    paddingVertical: 4,
    backgroundColor:'transparent',
    borderRadius: 2,
  },
  footerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingTop: 8,
  },
  leftFooter: {
    flexDirection: 'column',
    alignItems: 'center',
    width: '45%',
  },
  rightFooter: {
    flexDirection: 'column',
    alignItems: 'center',
    width: '45%',
    position:'relative'
  },
  footerLabel: {
    fontSize: 9.5,
    color: '#000',
    marginTop:5,
    fontWeight: 'bold',
  },
  footerValue: {
    fontSize: 9.5,
    color: '#000',
    fontWeight: 'bold',
    borderBottom: '1px dotted #000',
    paddingBottom: 8,
    paddingTop: 1,
    minWidth: 140,
    textAlign: 'center',
    marginTop: 2,
    marginLeft: 10,
  },
  signatureText: {
    fontSize: 10,
    color: '#000',
    fontWeight: 'bold',
    marginTop: 20,
    textAlign: 'right',
    borderTop: '1px solid #000',
    paddingTop: 3,
    minWidth: 140,
  },
  serialNumber: {
    position: 'absolute',
    top: -10,
    right: 24,
    fontSize: 10,
    color: '#000',
    fontWeight: 'bold',
    backgroundColor: '#fff',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 2,
  },
  fieldGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
    marginBottom: 2,
  },
  watermark: {
    position: 'absolute',
    top: '28mm',
    left: '42mm',
    width: '115mm',
    height: '85mm',
    opacity: 0.08,
    zIndex: 0,
  },
  photoImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  donationHighlight: {
    backgroundColor: '#fff3cd',
    paddingVertical: 3,
    paddingHorizontal: 6,
    borderRadius: 3,
    marginLeft: 2,
  },
  stampImg:{
    position:'absolute',
    bottom:-5,
    right:15,
    width:70,
    height:70
  }
});

// ─── Dynamic Value Component (Font switches per field) ──────────────────────────
const DynamicValue = ({ value, style }) => {
  const fieldLang = detectFieldLanguage(value);
  const fieldFont = LANG_CONFIG[fieldLang].font;
  
  return (
    <Text style={[style, { fontFamily: fieldFont }]}>
      {value || '---'}
    </Text>
  );
};

// ─── Certificate Page Component ────────────────────────────────────────────────
const CertificatePage = ({ data, selectedProgram, defaultLanguage = 'gujarati' }) => {
  const lang = LANG_CONFIG[defaultLanguage] || LANG_CONFIG.gujarati;
  const L = lang.labels;

  // Detect event label language
  const eventLabelLang = detectFieldLanguage(data?.state || '');
  const eventLabel = LANG_CONFIG[eventLabelLang].labels[
    selectedProgram?.isSuraksha ? 'death' : selectedProgram?.isMamera ? 'mamera' : 'marriage'
  ];

  return (
    <Page size={{ width: '210mm', height: '148mm' }} style={styles.page}>
      <View style={styles.outerBorder}>
        <Image src={TrsutData.frameImg} style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '210mm',
          height: '148mm',
          zIndex: -1,
        }} />

        <View style={styles.innerBorder}>

          {/* Watermark */}
          <Image 
            src={TrsutData.logo}
            style={styles.watermark}
          />

          {/* Top Spacer */}
          <View style={{ height: 100, width: '100%' }} />

          {/* Member ID Box */}
          <View style={styles.memberIdBox}>
            {data?.photoURL ? (
              <Image src={data.photoURL} style={styles.photoImage} />
            ) : (
              <View>
                <Text style={[styles.memberIdLabel, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.memberPhoto}
                </Text>
              </View>
            )}
          </View>

          {/* Scheme Box */}
          <View style={styles.schemeBox}>
            <DynamicValue 
              value={selectedProgram?.guname} 
              style={styles.schemeText}
            />
          </View>

          {/* Form Section */}
          <View style={styles.formSection}>
            {/* Row 1 */}
            <View style={[styles.row, {
              justifyContent: 'space-between',
              marginRight: 55
            }]}>
              <View style={styles.fieldGroup}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.membershipNo}
                </Text>
                <DynamicValue value={data?.registrationNumber || '---'} style={[styles.value, { minWidth: 90 }]} />
              </View>
              <View style={[styles.fieldGroup, { marginLeft: 20, marginRight: 40 }]}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.date}
                </Text>
                <DynamicValue value={data?.dateJoin || '---'} style={[styles.value, { minWidth: 60 }]} />
              </View>
            </View>

            {/* Row 2 */}
            <View style={styles.row}>
              <View style={styles.fieldGroup}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.name}
                </Text>
                <DynamicValue value={data?.displayName || '---'} style={[styles.value, { minWidth: 150 }]} />
              </View>
              <View style={styles.fieldGroup}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.fatherHusbandName}
                </Text>
                <DynamicValue value={data?.fatherName || '---'} style={[styles.value, { minWidth: 150 }]} />
              </View>
            </View>

            {/* Row 3 */}
            <View style={styles.row}>
              <View style={styles.fieldGroup}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.gotra}
                </Text>
                <DynamicValue value={data?.gotra || '---'} style={[styles.value, { minWidth: 90 }]} />
              </View>
              <View style={styles.fieldGroup}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.jati}
                </Text>
                <DynamicValue value={data?.jati || '---'} style={[styles.value, { minWidth: 100 }]} />
              </View>
              <View style={styles.fieldGroup}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.dob}
                </Text>
                <DynamicValue value={data?.bobDate || '---'} style={[styles.value, { minWidth: 110 }]} />
              </View>
            </View>

            {/* Row 4 */}
            <View style={styles.row}>
              <View style={styles.fieldGroup}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.mobile}
                </Text>
                <DynamicValue value={data?.phone || '---'} style={[styles.value, { minWidth: 140 }]} />
              </View>
              <View style={styles.fieldGroup}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.village}
                </Text>
                <DynamicValue value={data?.village || '---'} style={[styles.value, { minWidth: 135 }]} />
              </View>
            </View>

            {/* Row 5 */}
            <View style={styles.row}>
              <View style={styles.fieldGroup}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.district}
                </Text>
                <DynamicValue value={data?.district || '---'} style={[styles.value, { minWidth: 160 }]} />
              </View>
              <View style={styles.fieldGroup}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.state}
                </Text>
                <DynamicValue value={data?.state || '---'} style={[styles.value, { minWidth: 180 }]} />
              </View>
            </View>

            {/* Row 6 */}
            <View style={styles.row}>
              <View style={styles.fieldGroup}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.heir}
                </Text>
                <DynamicValue value={data?.guardian || '---'} style={[styles.value, { minWidth: 160 }]} />
              </View>
              <View style={styles.fieldGroup}>
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.cooperationAmt(eventLabel)}
                </Text>
                <DynamicValue value={data?.payAmount || '0'} style={[styles.value, { minWidth: 70 }]} />
                <Text style={[styles.label, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                  {L.rupees}
                </Text>
              </View>
            </View>
          </View>

          {/* Details Section */}
          {selectedProgram?.noteLine && (
            <View style={styles.detailsSection}>
              <Text style={{
                color: '#8B0000',
                fontWeight: 'bold',
                fontFamily: detectFieldLanguage(selectedProgram.noteLine) === 'gujarati' ? 'NotoSansGujrati' : 'NotoSansDevanagari'
              }}>
                {selectedProgram?.noteLine}
              </Text>
            </View>
          )}

          {/* Footer Section */}
          <View style={styles.footerSection}>
            <View style={styles.leftFooter}>
              <DynamicValue 
                value={`${data?.addedByName || '---'} (${data?.agentPhone || ''})`} 
                style={styles.footerValue} 
              />
              <Text style={[styles.footerLabel, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                {L.representative}
              </Text>
            </View>

            <View style={styles.rightFooter}>
              <DynamicValue 
                value={TrsutData?.name} 
                style={styles.footerValue} 
              />
              {TrsutData?.stampImg && (
                <Image src={TrsutData.stampImg} style={styles.stampImg}/>
              )}
              <Text style={[styles.footerLabel, { fontFamily: LANG_CONFIG[defaultLanguage].font }]}>
                {L.director}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </Page>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const CertificateComServerSide = ({ data, selectedProgram, defaultLanguage = 'gujarati' }) => {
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
        <CertificatePage
          key={memberData?.id || memberData?.registrationNumber || index}
          data={memberData}
          selectedProgram={selectedProgram}
          defaultLanguage={defaultLanguage}
        />
      ))}
    </Document>
  );
};

export default CertificateComServerSide;
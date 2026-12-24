
const nameDictionary = {
  muhammad: 'محمد',
  mohammed: 'محمد',
  mohammad: 'محمد',
  ahmad: 'احمد',
  ahmed: 'احمد',
  ajmal: 'اجمل',
  toseef: 'توصیف',
  tausif: 'توصیف',
  ali: 'علی',
  hassan: 'حسن',
  hasan: 'حسن',
  hussain: 'حسین',
  husain: 'حسین',
  usman: 'عثمان',
  uthman: 'عثمان',
  umar: 'عمر',
  omar: 'عمر',
  abu: 'ابو',
  abid: 'عابد',
  abdul: 'عبدال',
  rehman: 'رحمان',
  rahman: 'رحمان',
  rahim: 'رحیم',
  kareem: 'کریم',
  karim: 'کریم',
  bilal: 'بلال',
  hamza: 'حمزہ',
  saad: 'سعد',
  zain: 'زین',
  zainab: 'زینب',
  ayesha: 'عائشہ',
  aisha: 'عائشہ',
  fatima: 'فاطمہ',
  maryam: 'مریم',
  mariam: 'مریم',
  sana: 'ثناء',
  hina: 'حنا',
  iqra: 'اقرا',
  noor: 'نور',
  anas: 'انس',
  danish: 'دانش',
  farhan: 'فرحان',
  imran: 'عمران',
  irfan: 'عرفان',
  faisal: 'فیصل',
  khalid: 'خالد',
  tariq: 'طارق',
  yasir: 'یاسر',
  yasir: 'یاسر',
  raza: 'رضا',
  rizwan: 'رضوان',
  salman: 'سلمان',
  sohail: 'سہیل',
  shoaib: 'شعیب',
  waseem: 'وسیم',
  naveed: 'نوید',
  waqas: 'وقاص',
  tahir: 'طاہر',
  zahid: 'زاہد',
  zahra: 'زہرا',
  amna: 'آمنہ',
  komal: 'کومل',
  mahnoor: 'ماہ نور',
  dua: 'دعا',
  laiba: 'لائبہ',
  areeba: 'عریبہ',
  nimra: 'نمرہ',
  rabia: 'رابعہ',
  saba: 'صبا',
  sidra: 'سدرہ',
  meesha: 'میشہ',
  hira: 'حرا',
  sara: 'سارہ',
  sara: 'سارہ',
  khadija: 'خدیجہ',
  sumaiya: 'سمیہ',
  samina: 'ثمینہ',
  amir: 'عامر',
  aamir: 'عامر',
  asad: 'اسد',
  arslan: 'ارسلان',
  shahzaib: 'شہزیب',
  shehzad: 'شہزاد',
  talha: 'طلحہ',
  ahsan: 'احسن',
  ehsan: 'احسان',
  faisal: 'فیصل',
  junaid: 'جنید',
  kamran: 'کامران',
  adnan: 'عدنان',
  azan: 'اذان',
  azhar: 'اظہر',
  aziz: 'عزیز',
  babar: 'بابر',
  saif: 'سیف',
  shayan: 'شایان',
  affan: 'عفان',
  hamid: 'حمید',
  nadeem: 'ندیم',
  naeem: 'نعیم',
  akram: 'اکرم',
  asif: 'آصف',
  amjad: 'امجد',
  ejaz: 'اعجاز',
  ijaz: 'اعجاز',
  tariq: 'طارق',
  akhtar: 'اختر',
  javed: 'جاوید',
  jawad: 'جواد',
  farooq: 'فاروق',
  faruk: 'فاروق',
  mustafa: 'مصطفیٰ',
  mushtaq: 'مشتاق',
  yaseen: 'یاسین',
  yaseen: 'یاسین',
  yaseen: 'یاسین',
}

const patterns = [
  ['sh', 'ش'],
  ['ch', 'چ'],
  ['kh', 'خ'],
  ['gh', 'غ'],
  ['th', 'تھ'],
  ['dh', 'دھ'],
  ['ph', 'ف'],
  ['bh', 'بھ'],
  ['zh', 'ژ'],
  ['aa', 'ا'],
  ['ee', 'ی'],
  ['ii', 'ی'],
  ['oo', 'و'],
  ['uu', 'و'],
  ['ai', 'ے'],
  ['ay', 'ے'],
  ['ei', 'ے'],
  ['ou', 'و'],
  ['ow', 'و'],
  ['ck', 'ک'],
  ['qu', 'ق'],
  ['a', 'ا'],
  ['b', 'ب'],
  ['c', 'ک'],
  ['d', 'د'],
  ['e', 'ی'],
  ['f', 'ف'],
  ['g', 'گ'],
  ['h', 'ہ'],
  ['i', 'ی'],
  ['j', 'ج'],
  ['k', 'ک'],
  ['l', 'ل'],
  ['m', 'م'],
  ['n', 'ن'],
  ['o', 'و'],
  ['p', 'پ'],
  ['q', 'ق'],
  ['r', 'ر'],
  ['s', 'س'],
  ['t', 'ت'],
  ['u', 'و'],
  ['v', 'و'],
  ['w', 'و'],
  ['x', 'کس'],
  ['y', 'ی'],
  ['z', 'ز'],
]

export function toUrdu(value = '') {
  if (!value) return ''

  return String(value)
    .trim()
    .split(/\s+/)
    .map((word) => {
      const cleanWord = word.toLowerCase().replace(/[^a-z]/g, '')

      if (!cleanWord) return word

      if (nameDictionary[cleanWord]) {
        return nameDictionary[cleanWord]
      }

      let result = ''
      let index = 0

      while (index < cleanWord.length) {
        const match = patterns.find(([pattern]) =>
          cleanWord.startsWith(pattern, index)
        )

        if (match) {
          result += match[1]
          index += match[0].length
        } else {
          result += cleanWord[index]
          index += 1
        }
      }

      return result
    })
    .join(' ')
}

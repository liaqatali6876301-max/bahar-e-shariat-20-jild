export interface InlineGlossaryRule {
  termPattern: RegExp;
  meaning: string;
  key: string;
}

/**
 * Classical Fiqh, Aqaid, and archaic Persian/Arabic-Urdu terms
 * annotated inline as «term (آسان معنی)» on first occurrence per text block.
 * Ordered longest/most-specific first so compound terms match before single words.
 */
export const INLINE_GLOSSARY_RULES: InlineGlossaryRule[] = [
  // مرکب عقائد و اصولی اصطلاحات
  { key: 'wajib-ul-wujud', termPattern: /واجب\s*الوجود/g, meaning: 'جس کا ہونا لازمی اور ہمیشہ سے خود موجود ہو' },
  { key: 'azali-abadi', termPattern: /ازلی\s*و\s*ابدی/g, meaning: 'ہمیشہ سے اور ہمیشہ رہنے والا' },
  { key: 'sifaat-zatiya', termPattern: /صفاتِ\s*ذاتیہ/g, meaning: 'اللہ کی وہ صفات جو ہمیشہ اُس کی ذات کے ساتھ ہیں' },
  { key: 'qaza-mubram', termPattern: /قضا[ءے]\s*مبرم/g, meaning: 'اللہ کا وہ پکا فیصلہ جو نہ ٹلے' },
  { key: 'qaza-muallaq', termPattern: /قضا[ءے]\s*معلق/g, meaning: 'وہ فیصلہ جو دعا و عمل سے مشروط ہو' },
  { key: 'khatm-nubuwwat', termPattern: /ختمِ\s*نبوت/g, meaning: 'حضور ﷺ کا آخری نبی ہونا' },
  { key: 'alam-barzakh', termPattern: /عالمِ\s*برزخ/g, meaning: 'موت سے قیامت تک کی قبر والی زندگی' },
  { key: 'hashr-nashr', termPattern: /حشر\s*و\s*نشر/g, meaning: 'قیامت میں دوبارہ زندہ ہو کر جمع ہونا' },
  { key: 'zarooriyat-deen', termPattern: /ضروریاتِ\s*دین/g, meaning: 'اسلام کے مشہور اور بنیادی عقائد و احکام' },
  { key: 'mahal-aqli', termPattern: /محالِ\s*عقلی|عقلاً\s*محال/g, meaning: 'عقل کے لحاظ سے بالکل ناممکن' },

  // احکامِ شرعیہ کے مرکب درجات
  { key: 'farz-ain', termPattern: /فرضِ\s*عین/g, meaning: 'ہر مسلمان پر خود ادا کرنا لازم' },
  { key: 'farz-kifaya', termPattern: /فرضِ\s*کفایہ/g, meaning: 'بستی میں چند کے ادا کرنے سے سب بری ہو جائیں' },
  { key: 'sunnat-muakkada', termPattern: /سنتِ\s*مؤکدہ|سننِ\s*مؤکدہ/g, meaning: 'وہ سنت جس کی حضور ﷺ نے ہمیشہ پابندی فرمائی' },
  { key: 'makruh-tahrimi', termPattern: /مکروہِ\s*تحریمی/g, meaning: 'حرام کے قریب ناپسندیدہ و گناہ کا کام' },
  { key: 'makruh-tanzihi', termPattern: /مکروہِ\s*تنزیہی/g, meaning: 'ناپسندیدہ کام جس سے بچنا بہتر مگر گناہ نہیں' },

  // طہارت و نماز
  { key: 'najasat-ghaliza', termPattern: /نجاستِ\s*غلیظہ/g, meaning: 'بھاری ناپاکی جیسے پیشاب پاخانہ خون' },
  { key: 'najasat-khafifa', termPattern: /نجاستِ\s*خفیفہ/g, meaning: 'ہلکی ناپاکی جیسے حلال جانور کا پیشاب' },
  { key: 'hadas-asghar', termPattern: /حدثِ\s*اصغر/g, meaning: 'بے وضو ہونے کی حالت' },
  { key: 'hadas-akbar', termPattern: /حدثِ\s*اکبر/g, meaning: 'غسل فرض ہونے کی حالت' },
  { key: 'nawaqiz-wuzu', termPattern: /نواقضِ\s*وضو/g, meaning: 'وضو توڑنے والی چیزیں' },
  { key: 'saeed-tayyib', termPattern: /صعیدِ\s*طیب/g, meaning: 'پاک مٹی یا پتھر و ریت' },
  { key: 'mazoor-shari', termPattern: /معذورِ\s*شرعی/g, meaning: 'ایسا بیمار جس کا وضو مسلسل عذر سے ٹوٹتا رہے' },
  { key: 'takbir-tahrima', termPattern: /تکبیرِ\s*تحریمہ/g, meaning: 'نماز شروع کرنے کی پہلی اللہ اکبر' },
  { key: 'qada-akhira', termPattern: /قعد[ہۂ]\s*اخیر[ہ]?/g, meaning: 'نماز کے آخر میں التحیات کے لیے بیٹھنا' },
  { key: 'sajda-sahw', termPattern: /سجد[ہۂ]\s*سہو/g, meaning: 'نماز میں بھول چوک کے دو سجدے' },
  { key: 'sajda-tilawat', termPattern: /سجد[ہۂ]\s*تلاوت/g, meaning: 'آیتِ سجدہ پڑھنے یا سننے پر واجب سجدہ' },
  { key: 'musafir-shari', termPattern: /مسافرِ\s*شرعی/g, meaning: 'کم از کم ۹۲ کلومیٹر کے سفر کا ارادہ رکھنے والا' },
  { key: 'masah-khuffain', termPattern: /مسحِ\s*خفین/g, meaning: 'چمڑے کے موزوں پر گیلا ہاتھ پھیرنا' },

  // زکوٰۃ، روزہ، حج
  { key: 'nisab-zakat', termPattern: /نصابِ\s*زکوٰۃ/g, meaning: 'زکوٰۃ واجب ہونے کی مقررہ کم از کم مقدار' },
  { key: 'haulan-haul', termPattern: /حولانِ\s*حول/g, meaning: 'مال پر پورا ایک اسلامی سال گزرنا' },
  { key: 'masarif-zakat', termPattern: /مصارفِ\s*زکوٰۃ/g, meaning: 'زکوٰۃ کے شرعی حقدار لوگ' },
  { key: 'sadqa-fitr', termPattern: /صدق[ہۂ]\s*فطر/g, meaning: 'عید الفطر کا واجب صدقہ' },
  { key: 'jinayat-ihram', termPattern: /جنایاتِ\s*احرام/g, meaning: 'احرام کی پابندی توڑنے کی غلطیاں' },

  // نکاح و طلاق و معاملات
  { key: 'ijab-o-qubul', termPattern: /ایجاب\s*و\s*قبول/g, meaning: 'ایک فریق کی پیشکش اور دوسرے کی منظوری' },
  { key: 'mehr-misl', termPattern: /مہرِ\s*مثل/g, meaning: 'خاندان کی دیگر عورتوں جیسا مناسب مہر' },
  { key: 'talaq-sarih', termPattern: /طلاقِ\s*صریح/g, meaning: 'صاف اور واضح لفظوں میں طلاق' },
  { key: 'talaq-bain', termPattern: /طلاقِ\s*بائن/g, meaning: 'نکاح کو فوراً ختم کرنے والی طلاق' },
  { key: 'talaq-raji', termPattern: /طلاقِ\s*رجعی/g, meaning: 'جس میں عدت کے اندر رجوع ہو سکے' },
  { key: 'ghair-madkhula', termPattern: /غیر\s*مدخولہ/g, meaning: 'جس بیوی کی رخصتی نہ ہوئی ہو' },
  { key: 'bay-fasid', termPattern: /بیعِ\s*فاسد/g, meaning: 'شرعی خرابی والی خرید و فروخت' },
  { key: 'bay-salam', termPattern: /بیعِ\s*سلم/g, meaning: 'پیشگی رقم دے کر بعد میں مال لینے کا سودا' },
  { key: 'bay-sarf', termPattern: /بیعِ\s*صرف/g, meaning: 'سونے چاندی یا کرنسی کی باہمی خرید و فروخت' },
  { key: 'khiyar-shart', termPattern: /خیارِ\s*شرط/g, meaning: 'سودا رکھنے یا واپس کرنے کی مقررہ مہلت' },
  { key: 'khiyar-aib', termPattern: /خیارِ\s*عیب/g, meaning: 'عیب نکلنے پر چیز واپس کرنے کا حق' },
  { key: 'khiyar-ruyat', termPattern: /خیارِ\s*رؤیت/g, meaning: 'بن دیکھی چیز دیکھنے کے بعد واپس کرنے کا حق' },
  { key: 'ashab-faraiz', termPattern: /اصحابِ\s*فرائض/g, meaning: 'جن کا وراثتی حصہ قرآن میں مقرر ہے' },
  { key: 'zawi-ul-arham', termPattern: /ذوی\s*الارحام/g, meaning: 'وہ رشتہ دار جو ذی فرض اور عصبہ کے بعد وارث ہوں' },

  // مفرد فقہی و اعتقادی اصطلاحات
  { key: 'tanzih', termPattern: /تنزیہ[ہ]?/g, meaning: 'اللہ کو ہر عیب و نقص سے پاک ماننا' },
  { key: 'idrak', termPattern: /ادراک/g, meaning: 'مکمل سمجھ اور پہنچ' },
  { key: 'muakhaza', termPattern: /مؤاخذہ/g, meaning: 'پکڑ اور حساب کتاب' },
  { key: 'masoom', termPattern: /معصوم/g, meaning: 'گناہوں سے مکمل پاک و محفوظ' },
  { key: 'ismat', termPattern: /عصمت/g, meaning: 'گناہوں سے محفوظ رہنا' },
  { key: 'muajiza', termPattern: /معجزہ/g, meaning: 'نبی کے ہاتھوں ظاہر ہونے والا حیرت انگیز کام' },
  { key: 'karamat', termPattern: /کرامت/g, meaning: 'ولی اللہ سے ظاہر ہونے والا خارقِ عادت کام' },
  { key: 'istidraj', termPattern: /استدراج/g, meaning: 'گمراہ یا کافر کے ہاتھ پر ڈھیل کے طور پر عجیب کام ظاہر ہونا' },
  { key: 'barzakh', termPattern: /برزخ/g, meaning: 'موت سے قیامت تک کا درمیانی عالم' },
  { key: 'shafaat', termPattern: /شفاعت/g, meaning: 'بخشش کی سفارش' },
  { key: 'taqlid', termPattern: /تقلید/g, meaning: 'مستند امامِ مجتہد کی شرعی پیروی' },
  { key: 'ijtihad', termPattern: /اجتہاد/g, meaning: 'قرآن و حدیث سے شرعی مسائل استنباط کرنا' },
  { key: 'mujtahid', termPattern: /مجتہد/g, meaning: 'قرآن و حدیث سے مسائل نکالنے کا اہل امام' },
  { key: 'murtad', termPattern: /مرتد/g, meaning: 'اسلام چھوڑ کر کفر اختیار کرنے والا' },
  { key: 'mustahab', termPattern: /مستحب/g, meaning: 'کرنے پر ثواب، نہ کرنے پر گناہ نہیں' },
  { key: 'mandoob', termPattern: /مندوب/g, meaning: 'پسندیدہ و باعثِ ثواب کام' },
  { key: 'mubah', termPattern: /مباح/g, meaning: 'جائز کام جس پر نہ ثواب نہ گناہ' },
  { key: 'makruh', termPattern: /مکروہ/g, meaning: 'ناپسندیدہ عمل' },
  { key: 'mufsid', termPattern: /مفسد/g, meaning: 'عبادت یا معاملے کو توڑ دینے والا' },
  { key: 'fasid', termPattern: /فاسد/g, meaning: 'شرعی خرابی کی وجہ سے ٹوٹا ہوا' },
  { key: 'batil', termPattern: /باطل/g, meaning: 'کالعدم اور بالکل بے اثر' },
  { key: 'janabat', termPattern: /جنابت/g, meaning: 'غسل فرض ہونے والی ناپاکی' },
  { key: 'mazmaza', termPattern: /مضمضہ/g, meaning: 'منہ میں پانی لے کر اچھی طرح کلی کرنا' },
  { key: 'istinshaq', termPattern: /استنشاق/g, meaning: 'ناک کی نرم ہڈی تک پانی چڑھانا' },
  { key: 'tayammum', termPattern: /تیمم/g, meaning: 'پانی نہ ہونے یا عذر پر پاک مٹی سے پاکی حاصل کرنا' },
  { key: 'jabirah', termPattern: /جبیرہ/g, meaning: 'زخم یا ٹوٹی ہڈی پر بندھی پٹی' },
  { key: 'khuffain', termPattern: /خفین/g, meaning: 'چمڑے کے موزے' },
  { key: 'istihaza', termPattern: /استحاضہ/g, meaning: 'بیماری کی وجہ سے آنے والا خون' },
  { key: 'haiz', termPattern: /حیض/g, meaning: 'عورت کو ہر ماہ آنے والا مخصوص خون' },
  { key: 'nifas', termPattern: /نفاس/g, meaning: 'ولادت کے بعد آنے والا خون' },
  { key: 'istinja', termPattern: /استنجا/g, meaning: 'پیشاب پاخانے کے بعد صفائی کرنا' },
  { key: 'istibra', termPattern: /استبراء/g, meaning: 'پیشاب کے آخری قطرے تک اطمینان کرنا' },
  { key: 'tahrima', termPattern: /تحریمہ/g, meaning: 'نماز شروع کرنے کی اللہ اکبر' },
  { key: 'tashahhud', termPattern: /تشہد/g, meaning: 'نماز میں التحیات پڑھنا' },
  { key: 'qasr', termPattern: /قصر/g, meaning: 'سفر میں ۴ رکعت فرض کو ۲ رکعت پڑھنا' },
  { key: 'masbooq', termPattern: /مسبوق/g, meaning: 'جس کی کچھ رکعتیں امام کے ساتھ نکل جائیں' },
  { key: 'lahiq', termPattern: /لاحق/g, meaning: 'امام کے ساتھ شریک ہو کر بعد میں عذر سے رکعت چھوٹ جانے والا' },
  { key: 'nisab', termPattern: /نصاب/g, meaning: 'زکوٰۃ یا قربانی واجب ہونے کی مقررہ حد' },
  { key: 'ushr', termPattern: /عشر/g, meaning: 'کھیتی کی پیداوار کی شرعی زکوٰۃ' },
  { key: 'saima', termPattern: /سائمہ/g, meaning: 'چراگاہوں میں خود چرنے والے مویشی' },
  { key: 'kaffara', termPattern: /کفار[ہۂ]/g, meaning: 'شرعی خلاف ورزی کا مقررہ جرمانہ و تلافی' },
  { key: 'fidya', termPattern: /فدیہ/g, meaning: 'عذر کے بدلے مسکین کو کھانا یا رقم دینا' },
  { key: 'itikaf', termPattern: /اعتکاف/g, meaning: 'عبادت کی نیت سے مسجد میں ٹھہرنا' },
  { key: 'miqat', termPattern: /میقات/g, meaning: 'حج و عمرے کا احرام باندھنے کی مقررہ حد' },
  { key: 'ihram', termPattern: /احرام/g, meaning: 'حج یا عمرے کی نیت اور تلبیہ پڑھ کر پابند ہونا' },
  { key: 'tawaf', termPattern: /طواف/g, meaning: 'کعبہ شریف کے گرد سات چکر لگانا' },
  { key: 'sai', termPattern: /سعی/g, meaning: 'صفا و مروہ کے درمیان سات چکر چلنا' },
  { key: 'ramal', termPattern: /رمل/g, meaning: 'طواف کے پہلے تین چکروں میں اکڑ کر تیز چلنا' },
  { key: 'hady', termPattern: /ہدی/g, meaning: 'حرم میں پیش کی جانے والی قربانی' },
  { key: 'kufu', termPattern: /کفو/g, meaning: 'نکاح میں خاندانی و دینی برابری' },
  { key: 'muharramat', termPattern: /محرمات/g, meaning: 'جن سے ہمیشہ کے لیے نکاح حرام ہے' },
  { key: 'razaat', termPattern: /رضاعت/g, meaning: 'دودھ پلانے سے ثابت ہونے والا رشتہ' },
  { key: 'kinaya', termPattern: /کنایہ/g, meaning: 'اشارے یا غیر واضح لفظوں سے طلاق یا بات' },
  { key: 'khula', termPattern: /خلع/g, meaning: 'مال یا مہر کے بدلے بیوی کا نکاح ختم کرانا' },
  { key: 'zihar', termPattern: /ظہار/g, meaning: 'بیوی کو محرم عورت کی پشت سے تشبیہ دینا' },
  { key: 'ila', termPattern: /ایلاء/g, meaning: 'چار ماہ یا زیادہ بیوی سے الگ رہنے کی قسم' },
  { key: 'lian', termPattern: /لعان/g, meaning: 'تہمت پر میاں بیوی کی مخصوص شرعی قسمیں' },
  { key: 'iddat', termPattern: /عدت/g, meaning: 'طلاق یا وفات کے بعد انتظار کی شرعی مدت' },
  { key: 'ihdad', termPattern: /احداد/g, meaning: 'شوہر کی وفات پر بناؤ سنگھار ترک کر کے سوگ کرنا' },
  { key: 'hizanat', termPattern: /حضانت/g, meaning: 'کم سن بچے کی پرورش کا حق' },
  { key: 'nafaqa', termPattern: /نفقہ/g, meaning: 'کھانا، کپڑا اور رہائش کا خرچ' },
  { key: 'madkhula', termPattern: /مدخولہ/g, meaning: 'جس بیوی سے رخصتی اور خلوت ہو چکی ہو' },
  { key: 'tazir', termPattern: /تعزیر/g, meaning: 'قاضی کی مقرر کردہ عبرت ناک سزا' },
  { key: 'sariqa', termPattern: /سرقہ/g, meaning: 'چوری' },
  { key: 'qazf', termPattern: /قذف/g, meaning: 'پاکدامن پر زنا کی جھوٹی تہمت لگانا' },
  { key: 'laqeet', termPattern: /لقیط/g, meaning: 'راستے میں ملا ہوا لاوارث بچہ' },
  { key: 'luqta', termPattern: /لقطہ/g, meaning: 'راستے میں گری ہوئی ملی چیز' },
  { key: 'mafqud', termPattern: /مفقود/g, meaning: 'لاپتہ شخص جس کی خبر نہ ہو' },
  { key: 'waqf', termPattern: /وقف/g, meaning: 'اللہ کی راہ میں جائیداد ہمیشہ کے لیے مختص کرنا' },
  { key: 'tawliyat', termPattern: /تولیت/g, meaning: 'وقف جائیداد کی نگرانی و انتظام' },
  { key: 'mutawalli', termPattern: /متولی/g, meaning: 'وقف کا نگران و منتظم' },
  { key: 'mudarabat', termPattern: /مضاربت/g, meaning: 'ایک کا سرمایہ اور دوسرے کی محنت والی شراکت' },
  { key: 'mabi', termPattern: /مبیع/g, meaning: 'وہ چیز جو بیچی جائے' },
  { key: 'thaman', termPattern: /ثمن/g, meaning: 'قیمت' },
  { key: 'iqala', termPattern: /اقالہ/g, meaning: 'باہمی رضامندی سے سودا ختم کرنا' },
  { key: 'murabaha', termPattern: /مرابحہ/g, meaning: 'اصل لاگت بتا کر مقررہ نفع پر بیچنا' },
  { key: 'tawliya', termPattern: /تولیہ/g, meaning: 'جتنا خریدا اتنے ہی پر بغیر نفع بیچنا' },
  { key: 'fuzuli', termPattern: /فضولی/g, meaning: 'بغیر اجازت دوسرے کا معاملہ کرنے والا' },
  { key: 'riba', termPattern: /ربا/g, meaning: 'حرام سود' },
  { key: 'istisna', termPattern: /استصناع/g, meaning: 'کاریگر کو کوئی چیز بنانے کا آرڈر دینا' },
  { key: 'kafalat', termPattern: /کفالت/g, meaning: 'کسی کی ذمہ داری یا ضمانت اٹھانا' },
  { key: 'hawala', termPattern: /حوالہ/g, meaning: 'قرض کا مطالبہ کسی تیسرے ذمہ دار پر منتقل کرنا' },
  { key: 'wadiat', termPattern: /ودیعت/g, meaning: 'امانت رکھوانا' },
  { key: 'ariyat', termPattern: /عاریت/g, meaning: 'عارضی استعمال کے لیے بغیر کرایہ دینا' },
  { key: 'hiba', termPattern: /ہبہ/g, meaning: 'تحفہ اور بغیر بدلے مالک بنانا' },
  { key: 'ijara', termPattern: /اجارہ/g, meaning: 'کرایہ یا مزدوری کا معاہدہ' },
  { key: 'ajir', termPattern: /اجیر/g, meaning: 'مزدور یا ملازم' },
  { key: 'shufa', termPattern: /شفعہ/g, meaning: 'پڑوس یا شرکت کے باعث خریدنے کا پہلا حق' },
  { key: 'muzaraat', termPattern: /مزارعت/g, meaning: 'فصل میں حصے پر زمین کاشت کو دینا' },
  { key: 'musaqat', termPattern: /مساقات/g, meaning: 'پھل میں حصے پر باغ کی دیکھ بھال' },
  { key: 'ikrah', termPattern: /اکراہ/g, meaning: 'زبردستی اور دھمکی سے مجبور کرنا' },
  { key: 'rahn', termPattern: /رہن/g, meaning: 'قرض کے بدلے کوئی چیز گروی رکھنا' },
  { key: 'qisas', termPattern: /قصاص/g, meaning: 'جان یا زخم کے برابر بدلہ' },
  { key: 'diyat', termPattern: /دیت/g, meaning: 'قتل یا زخم کا مالی معاوضہ یعنی خون بہا' },
  { key: 'qasama', termPattern: /قسامہ/g, meaning: 'ناحق قتل کے شبہے میں بستی والوں کی قسمیں' },
  { key: 'aqiqa', termPattern: /عقیقہ/g, meaning: 'بچے کی پیدائش پر شکرانے کی قربانی' },
  { key: 'uzhiya', termPattern: /اضحیہ/g, meaning: 'بقر عید کی قربانی' },
  { key: 'wasiyyat', termPattern: /وصیت/g, meaning: 'مرنے کے بعد کے لیے خیر کا حکم کر جانا' },
  { key: 'tarika', termPattern: /ترکہ/g, meaning: 'میت کا چھوڑا ہوا مال و جائیداد' },
  { key: 'asabat', termPattern: /عصبات/g, meaning: 'بچا ہوا ترکہ پانے والے قریبی رشتے دار' },
  { key: 'hajb', termPattern: /حجب/g, meaning: 'قریبی وارث کی وجہ سے دوسرے کا حصہ کم یا بند ہونا' },
  { key: 'awl', termPattern: /عول/g, meaning: 'وارثوں کے حصے بڑھ جانے پر برابر کٹوتی' },
  { key: 'munasikha', termPattern: /مناسخہ/g, meaning: 'ترکہ تقسیم ہونے سے پہلے کسی وارث کے فوت ہونے کا حساب' },
  { key: 'khuntha', termPattern: /خنثیٰ/g, meaning: 'ایسا شخص جس میں مرد و عورت دونوں کی علامات ہوں' },
  { key: 'takharuj', termPattern: /تخارج/g, meaning: 'کچھ مال لے کر وراثت یا شرکت سے صلحاً دستبردار ہونا' },

  // مشکل ادبی / عربی و فارسی الفاظ جو عام متن میں آتے ہیں
  { key: 'qasdan', termPattern: /قصداً/g, meaning: 'جان بوجھ کر' },
  { key: 'sahwan', termPattern: /سہواً/g, meaning: 'بھولے سے' },
  { key: 'sharan', termPattern: /شرعاً/g, meaning: 'شریعت کی رو سے' },
  { key: 'aqlan', termPattern: /عقلاً/g, meaning: 'عقل کے لحاظ سے' },
  { key: 'basharteka', termPattern: /بشرطیکہ/g, meaning: 'اس شرط کے ساتھ کہ' },
  { key: 'biljumla', termPattern: /بالجملہ/g, meaning: 'مجموعی طور پر' },
  { key: 'bila-uzr', termPattern: /بلا\s*عذر/g, meaning: 'بغیر کسی مجبوری کے' },
  { key: 'mutlaqan', termPattern: /مطلقاً/g, meaning: 'بغیر کسی قید کے' },
  { key: 'ijma', termPattern: /اجماع/g, meaning: 'تمام علماء کا اتفاق' },
  { key: 'mutawatir', termPattern: /متواتر/g, meaning: 'لگاتار تواتر سے ثابت' },
  { key: 'mauquf', termPattern: /موقوف/g, meaning: 'منحصر یا رکا ہوا' },
  { key: 'munqati', termPattern: /منقطع/g, meaning: 'ٹوٹا یا بند ہوا' },
  { key: 'mutafarriq', termPattern: /متفرق/g, meaning: 'الگ الگ بکھرا ہوا' },
  { key: 'qalil', termPattern: /قلیل/g, meaning: 'تھوڑا' },
  { key: 'kathir', termPattern: /کثیر/g, meaning: 'زیادہ' },
  { key: 'adna', termPattern: /ادنیٰ/g, meaning: 'ذرا سا بھی' },
  { key: 'istitaat', termPattern: /استطاعت/g, meaning: 'طاقت و مالی وسعت' },
];

const URDU_CHAR_RE = /[\u0600-\u06FF]/;

/**
 * Annotates difficult terms in Urdu text inline with their simple Urdu meaning in parentheses:
 * e.g. «نصاب (زکوٰۃ واجب ہونے کی مقررہ کم از کم مقدار)».
 * - Never modifies Arabic Quranic segments inside ﴿...﴾.
 * - Only annotates each term once per text block to preserve clean reading flow.
 * - Skips if already followed by parentheses `(` or `（`.
 */
export function annotateDifficultWords(text: string): string {
  if (!text || text.length < 3) return text;

  // Preserve Quranic bracketed segments untouched
  const parts = text.split(/(﴿[^﴾]*﴾)/g);
  const seenKeys = new Set<string>();

  const annotatedParts = parts.map((segment) => {
    if (segment.startsWith('﴿') && segment.endsWith('﴾')) {
      return segment;
    }

    let out = segment;
    for (const rule of INLINE_GLOSSARY_RULES) {
      if (seenKeys.has(rule.key)) continue;

      rule.termPattern.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = rule.termPattern.exec(out)) !== null) {
        const start = match.index;
        const end = start + match[0].length;

        const prevChar = start > 0 ? out[start - 1] : '';
        const nextChar = end < out.length ? out[end] : '';

        // Enforce Urdu whole-word boundaries
        if (prevChar && URDU_CHAR_RE.test(prevChar)) continue;
        if (nextChar && URDU_CHAR_RE.test(nextChar)) continue;

        // Skip if a parenthetical gloss already immediately follows
        const tail = out.slice(end).trimStart();
        if (tail.startsWith('(') || tail.startsWith('（')) {
          seenKeys.add(rule.key);
          break;
        }

        out = `${out.slice(0, end)} (${rule.meaning})${out.slice(end)}`;
        seenKeys.add(rule.key);
        break;
      }
    }
    return out;
  });

  return annotatedParts.join('');
}
